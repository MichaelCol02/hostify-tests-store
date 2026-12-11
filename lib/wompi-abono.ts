import { supabaseAdmin } from './supabase-admin'
import { getPack, testDeCompraSolo } from './pricing'
import { findOrCreateUser } from './account'
import { getProducto } from './productos'
import { PASE } from './campana'
import { crearCodigosPase } from './pase-codigos'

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

  // Un recurso, o un test especializado comprado solo, no entrega créditos:
  // entrega acceso. El recurso abre un pase largo, porque es material de
  // consulta; el test queda abierto 24 horas, como si se hubiera empezado con créditos.
  const producto = getProducto(pedido.pack_id)
  const testSolo = testDeCompraSolo(pedido.pack_id)
  if (producto || testSolo) {
    const hasta = new Date()
    if (producto) hasta.setMonth(hasta.getMonth() + producto.meses)
    else hasta.setHours(hasta.getHours() + 24)

    const { error: errorPase } = await supabaseAdmin
      .from('test_attempts')
      .insert({ user_id: destinatario, test_id: producto ? producto.recurso : testSolo, expires_at: hasta.toISOString() })
    if (errorPase) throw new Error(errorPase.message)

    // Queda en el libro de cuentas sin mover el saldo: es una compra, no un crédito.
    const { error: errorRegistro } = await supabaseAdmin.from('credit_transactions').upsert(
      {
        user_id: destinatario,
        delta: 0,
        reason: 'purchase',
        pack_id: pedido.pack_id,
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

  // Los códigos se crean siempre iguales para esta compra: si el aviso de Wompi y
  // el regreso del pago llegan a la vez, o Wompi reintenta, no salen repetidos.
  await crearCodigosPase(destinatario, trx.reference)

  // Queda en el libro de cuentas sin mover el saldo: la página de pago exitoso lo busca aquí.
  const { error: errorRegistro } = await supabaseAdmin.from('credit_transactions').upsert(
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
