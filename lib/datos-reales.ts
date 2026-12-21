import { supabaseAdmin } from '@/lib/supabase-admin'
import { MIN_CALIFICACIONES, type DatoReal } from '@/lib/seleccion'

/** Cuántas personas distintas han hecho cada test y cómo lo califican, sacado
 *  de la base de datos. Si la consulta falla, no se muestra nada: nunca se
 *  rellena con números de mentira. */
export async function datosReales(): Promise<Record<string, DatoReal>> {
  const out: Record<string, DatoReal> = {}
  try {
    const [{ data: intentos }, { data: opiniones }] = await Promise.all([
      supabaseAdmin.from('test_attempts').select('test_id, user_id').limit(20000),
      supabaseAdmin.from('reviews').select('test_id, rating, comment').limit(20000),
    ])
    const gente: Record<string, Set<string>> = {}
    for (const f of intentos ?? []) {
      if (!f.test_id || !f.user_id) continue
      ;(gente[f.test_id] ??= new Set()).add(f.user_id)
    }
    for (const [id, s] of Object.entries(gente)) out[id] = { personas: s.size, calificaciones: 0 }

    const suma: Record<string, { n: number; t: number }> = {}
    for (const o of opiniones ?? []) {
      // Las pruebas técnicas no cuentan.
      if (!o.test_id || /prueba t[eé]cnica/i.test(o.comment ?? '')) continue
      const s = (suma[o.test_id] ??= { n: 0, t: 0 })
      s.n += 1
      s.t += Number(o.rating) || 0
    }
    for (const [id, s] of Object.entries(suma)) {
      const d = (out[id] ??= { personas: 0, calificaciones: 0 })
      d.calificaciones = s.n
      if (s.n >= MIN_CALIFICACIONES) d.estrellas = Math.round((s.t / s.n) * 10) / 10
    }
  } catch {
    return {}
  }
  return out
}
