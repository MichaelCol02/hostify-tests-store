import { createHmac, timingSafeEqual } from 'crypto'
import { supabaseAdmin } from './supabase-admin'
import { CLAVES_PUBLICAS } from './claves-tests'

/** Informes que la persona decide enviarle a Michael. Lo que se guarda es el
 *  estado del test (sus respuestas), en un espacio privado; el informe se
 *  vuelve a dibujar con el mismo test cuando él lo abre. */

export const BUCKET = 'informes'

/** Llave de localStorage de cada test. Todo lo que empieza así es de ese test. */
export const CLAVES = CLAVES_PUBLICAS

const LLAVE = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

/** Enlace para ver un informe: vale unas horas y solo para ese archivo. */
export function firmarVista(archivo: string, vence: number) {
  return createHmac('sha256', LLAVE).update(`informe:${archivo}:${vence}`).digest('base64url')
}

export function vistaValida(archivo: string, vence: number, firma: string | null) {
  if (!firma || !LLAVE || !Number.isFinite(vence) || vence < Date.now()) return false
  const a = Buffer.from(firmarVista(archivo, vence))
  const b = Buffer.from(firma)
  return a.length === b.length && timingSafeEqual(a, b)
}

/** Quién puede ver los informes. La lista vive en el espacio privado, no en el
 *  código: el repositorio es público. */
export async function esAdmin(correo: string | null | undefined) {
  if (!correo) return false
  const { data } = await supabaseAdmin.storage.from(BUCKET).download('_config/admins.json')
  if (!data) return false
  try {
    const lista: string[] = JSON.parse(await data.text()).admins ?? []
    return lista.map((c) => c.toLowerCase()).includes(correo.toLowerCase())
  } catch {
    return false
  }
}

/** Busca el primer «nombre» dentro del estado guardado del test. */
export function nombreEnEstado(estado: Record<string, string>): string | null {
  const buscar = (v: unknown, prof = 0): string | null => {
    if (!v || typeof v !== 'object' || prof > 4) return null
    for (const [k, x] of Object.entries(v as Record<string, unknown>)) {
      if (/^nombre/i.test(k) && typeof x === 'string' && x.trim()) return x.trim().slice(0, 80)
    }
    for (const x of Object.values(v as Record<string, unknown>)) {
      const r = buscar(x, prof + 1)
      if (r) return r
    }
    return null
  }
  for (const valor of Object.values(estado)) {
    try {
      const r = buscar(JSON.parse(valor))
      if (r) return r
    } catch {}
  }
  return null
}
