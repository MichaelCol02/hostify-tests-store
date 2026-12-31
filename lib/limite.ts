import type { NextRequest } from 'next/server'
import { supabaseAdmin } from './supabase-admin'

/** La dirección desde la que llega el pedido. Netlify pone la suya; en otro
 *  hosting vale la primera de x-forwarded-for. */
export function ipDe(req: NextRequest) {
  return req.headers.get('x-nf-client-connection-ip') || (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'anon'
}

/** Freno de uso que vive en la base, así que vale para todas las copias del
 *  servidor y no se borra al reiniciar. Devuelve true si el pedido puede pasar.
 *  Necesita la migración 017; mientras no esté aplicada deja pasar (los frenos
 *  en memoria de cada ruta siguen activos). */
export async function permitido(clave: string, maximo: number, segundos: number) {
  try {
    const { data, error } = await supabaseAdmin.rpc('store_limite', { p_clave: clave.slice(0, 120), p_max: maximo, p_segundos: segundos })
    if (error) return true
    return data !== false
  } catch {
    return true
  }
}
