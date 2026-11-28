import { supabaseAdmin } from './supabase-admin'
import { getPack } from './pricing'
import { findOrCreateUser } from './account'
import { getProducto } from './productos'
import { PASE } from './campana'
import { notaPase, testsDelPase } from './pase'

export interface TransaccionWompi {
  id: string
  reference: string
  status: string
  amount_in_cents: number
  customer_email?: string | null
}

export type ResultadoAbono =
  | { abonado: true; creditos: number }
  | { abonado: false; motivo: string }

/** Abona los créditos de una compra de Wompi. La usan el aviso de Wompi y la
 *  página de regreso del pago: quien llegue primero abona, y el segundo no
 *  duplica nada porque la referencia es única y el pedido queda marcado. */
export async function abonarCompra(trx: TransaccionWompi): Promise<ResultadoAbono> {
  if (trx.status !== 'APPROVED') return { abonado: false, motivo: `la transacción está en ${trx.status}` }

  const { data: pedido } = await supabaseAdmin
    .from('wompi_orders')
    .select('reference, pack_id, credits, amount_cop, email, user_id, credited_at')
    .eq('reference', trx.reference)
    .maybeSingle()

  if (!pedido) return { abonado: false, motivo: 'no existe un pedido con esa referencia' }
  if (pedido.credited_at) return { abonado: true, creditos: pedido.credits }

  // El pase total se abona aunque la campaña ya haya terminado: lo que cuenta es que se pagó.
  if (pedido.pack_id === PASE.id) return abonarPase(trx, pedido)

  const pack = getPack(pedido.pack_id)
  if (!pack) return { abonado: false, motivo: 'el paquete del pedido ya no existe' }
  // Los créditos son los que se prometieron al comprar, no los de hoy: si la
  // oferta se acaba entre el pago y el aviso, nadie recibe menos de lo pagado.
  const creditos = pedido.credits || pack.credits
  if (trx.amount_in_cents !== pedido.amount_cop * 100) {
    return { abonado: false, motivo: 'el monto cobrado no corresponde al pedido' }
  }

  const correo = pedido.email || trx.customer_email
  if (!pedido.user_id && !correo) return { abonado: false, motivo: 'no hay a quién abonarle' }

  const destinatario = pedido.user_id || (await findOrCreateUser(correo!))

  // Un recurso no entrega créditos: entrega acceso. Se abre un pase largo,
  // porque es material de consulta y se vuelve a él muchas veces.
  const producto = getProducto(pedido.pack_id)
  if (producto) {
    const hasta = new Date()
    hasta.setMonth(hasta.getMonth() + producto.meses)

    const { error: errorPase } = await supabaseAdmin
      .from('test_attempts')
      .insert({ user_id: destinatario, test_id: producto.recurso, expires_at: hasta.toISOString() })
    if (errorPase) throw new Error(errorPase.message)

    // Queda en el libro de cuentas sin mover el saldo: es una compra, no un crédito.
    const { error: errorRegistro } = await supabaseAdmin.from('credit_transactions').upsert(
      {
        user_id: destinatario,
        delta: 0,
        reason: 'purchase',
        pack_id: producto.id,
        amount: pedido.amount_cop,
        currency: 'COP',
        provider: 'wompi',
        wompi_reference: trx.reference,
      },
      { onConflict: 'wompi_reference', ignoreDuplicates: true }
    )
    if (errorRegistro) throw new Error(errorRegistro.message)

    await supabaseAdmin
      .from('wompi_orders')
      .update({
        status: 'APPROVED',
        transaction_id: trx.id,
        user_id: destinatario,
        email: correo,
        credited_at: new Date().toISOString(),
      })
      .eq('reference', trx.reference)

    return { abonado: true, creditos: 0 }
  }

  const { error } = await supabaseAdmin.from('credit_transactions').upsert(
    {
      user_id: destinatario,
      delta: creditos,
      reason: 'purchase',
      pack_id: pack.id,
      amount: pedido.amount_cop,
      currency: 'COP',
      provider: 'wompi',
      wompi_reference: trx.reference,
    },
    { onConflict: 'wompi_reference', ignoreDuplicates: true }
  )
  if (error) throw new Error(error.message)

  await supabaseAdmin
    .from('wompi_orders')
    .update({
      status: 'APPROVED',
      transaction_id: trx.id,
      user_id: destinatario,
      email: correo,
      credited_at: new Date().toISOString(),
    })
    .eq('reference', trx.reference)

  return { abonado: true, creditos }
}

/** Abona un pase total: crea un código por cada test a la venta, amarrado a ese
 *  test. Los de pareja valen los créditos que cuesta el test (dos), así abren
 *  la lectura de los dos. Si el aviso llega dos veces, no se crean de nuevo. */
async function abonarPase(
  trx: TransaccionWompi,
  pedido: { reference: string; amount_cop: number; email: string | null; user_id: string | null },
): Promise<ResultadoAbono> {
  if (trx.amount_in_cents !== pedido.amount_cop * 100) {
    return { abonado: false, motivo: 'el monto cobrado no corresponde al pedido' }
  }
  const correo = pedido.email || trx.customer_email
  if (!pedido.user_id && !correo) return { abonado: false, motivo: 'no hay a quién abonarle' }
  const destinatario = pedido.user_id || (await findOrCreateUser(correo!))
  const nota = notaPase(destinatario, trx.reference)

  // Primero se anota la compra. Quien logra anotarla es quien crea los códigos:
  // así, si el aviso de Wompi y el regreso del pago llegan a la vez, no salen dos juegos.
  const { data: anotada, error: errorRegistro } = await supabaseAdmin
    .from('credit_transactions')
    .upsert(
      {
        user_id: destinatario,
        delta: 0,
        reason: 'purchase',
        pack_id: PASE.id,
        amount: pedido.amount_cop,
        currency: 'COP',
        provider: 'wompi',
        wompi_reference: trx.reference,
      },
      { onConflict: 'wompi_reference', ignoreDuplicates: true },
    )
    .select('id')
  if (errorRegistro) throw new Error(errorRegistro.message)
  const mia = (anotada ?? []).length > 0

  const { count } = await supabaseAdmin.from('coupons').select('code', { count: 'exact', head: true }).eq('note', nota)
  // Si otro intento anotó la compra pero falló antes de crear los códigos, este los crea.
  let huerfana = false
  if (!mia && !count) {
    // Solo se considera huérfana si la anotación tiene más de dos minutos: antes de eso
    // puede ser otro intento que todavía está creando los códigos.
    const { data: previa } = await supabaseAdmin
      .from('credit_transactions')
      .select('created_at')
      .eq('wompi_reference', trx.reference)
      .maybeSingle()
    huerfana = !!previa && Date.now() - new Date(previa.created_at).getTime() > 120000
  }
  if (!count && !mia && !huerfana) {
    // Otro intento está creando los códigos en este momento. Se responde con error
    // para que Wompi vuelva a avisar más tarde, cuando ya existan o se puedan rehacer.
    throw new Error('los códigos del pase se están creando en otro intento')
  }
  if (!count) {
    // Solo los tests que de verdad existen en la base de datos, para que ningún código quede roto.
    const { data: filas } = await supabaseAdmin.from('store_tests').select('id')
    const existentes = new Set((filas ?? []).map((f: { id: string }) => f.id))
    const vence = new Date()
    vence.setMonth(vence.getMonth() + PASE.meses)
    const letras = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
    const azar = () => Array.from({ length: 6 }, () => letras[Math.floor(Math.random() * letras.length)]).join('')

    const codigos = testsDelPase()
      .filter((t) => existentes.has(t.id))
      .map((t) => ({
        code: `PASE-${azar()}`,
        credits: Math.max(1, t.credits),
        max_uses: 1,
        expires_at: vence.toISOString(),
        note: nota,
        test_id: t.id,
      }))
    const { error } = await supabaseAdmin.from('coupons').insert(codigos)
    if (error) throw new Error(error.message)
  }

  await supabaseAdmin
    .from('wompi_orders')
    .update({
      status: 'APPROVED',
      transaction_id: trx.id,
      user_id: destinatario,
      email: correo,
      credited_at: new Date().toISOString(),
    })
    .eq('reference', trx.reference)

  return { abonado: true, creditos: 0 }
}
