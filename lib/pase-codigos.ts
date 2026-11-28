import { createHmac } from 'crypto'
import { supabaseAdmin } from './supabase-admin'
import { PASE } from './campana'
import { notaPase, testsDelPase } from './pase'

const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const SECRETO = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.WOMPI_INTEGRITY_SECRET || 'hostify'

/** El código de un test dentro de una compra siempre es el mismo. Así, si dos
 *  procesos lo crean a la vez, o se vuelve a intentar, nunca sale repetido.
 *  Lleva una firma secreta: no se puede adivinar a partir de la referencia. */
export function codigoPase(referencia: string, testId: string) {
  const h = createHmac('sha256', SECRETO).update(`${referencia}:${testId}`).digest()
  let c = ''
  for (let i = 0; i < 8; i++) c += LETRAS[h[i] % LETRAS.length]
  return `PASE-${c}`
}

/** Crea los códigos del pase que falten para una compra. Solo para los tests que
 *  ya existen en la base de datos; los demás se crean la próxima vez que se llame
 *  (cuando la persona abre su panel), así ningún test del pase se queda sin código. */
export async function crearCodigosPase(usuario: string, referencia: string) {
  const { data: filas, error: errorTests } = await supabaseAdmin.from('store_tests').select('id')
  if (errorTests) throw new Error(errorTests.message)
  const existentes = new Set((filas ?? []).map((f: { id: string }) => f.id))

  const vence = new Date()
  vence.setMonth(vence.getMonth() + PASE.meses)
  const nota = notaPase(usuario, referencia)

  const codigos = testsDelPase()
    .filter((t) => existentes.has(t.id))
    .map((t) => ({
      code: codigoPase(referencia, t.id),
      credits: Math.max(1, t.credits),
      max_uses: 1,
      // Los tests que salen después cuentan sus 12 meses desde que se compró el pase,
      // pero nunca vencen antes de un año después de su lanzamiento.
      expires_at: vencimiento(vence, t.lanzamiento),
      note: nota,
      test_id: t.id,
    }))
  if (!codigos.length) return 0

  const { error } = await supabaseAdmin.from('coupons').upsert(codigos, { onConflict: 'code', ignoreDuplicates: true })
  if (error) throw new Error(error.message)
  return codigos.length
}

function vencimiento(base: Date, lanzamiento?: string) {
  if (!lanzamiento) return base.toISOString()
  const desdeLanzamiento = new Date(`${lanzamiento}T00:00:00-05:00`)
  desdeLanzamiento.setMonth(desdeLanzamiento.getMonth() + PASE.meses)
  return (desdeLanzamiento > base ? desdeLanzamiento : base).toISOString()
}
