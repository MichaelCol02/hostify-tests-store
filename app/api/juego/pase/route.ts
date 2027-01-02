import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { juegoValido } from '@/lib/intento'
import { testDeClave } from '@/lib/juegos'

/** El sitio del juego pregunta aquí si un pase sigue vigente antes de abrir
 *  una sala completa. No entrega nada: solo dice sí o no, y hasta cuándo. */
export async function GET(req: NextRequest) {
  const pase = req.nextUrl.searchParams.get('p') ?? ''
  const testId = testDeClave(req.nextUrl.searchParams.get('juego'))
  const corte = pase.indexOf('.')
  const intento = pase.slice(0, corte)
  const firma = pase.slice(corte + 1)
  const no = (error: string, status = 403) =>
    NextResponse.json({ ok: false, error }, { status, headers: { 'Cache-Control': 'no-store' } })

  if (!testId || corte < 1 || !/^[0-9a-f-]{36}$/i.test(intento) || !juegoValido(intento, firma)) {
    return no('Ese pase no es válido. Abre el juego desde tu panel de Hostify.')
  }

  const { data: fila } = await supabaseAdmin
    .from('test_attempts')
    .select('test_id, expires_at')
    .eq('id', intento)
    .maybeSingle()

  if (!fila || fila.test_id !== testId) {
    return no('Ese pase es de otro juego. Abre este juego desde tu panel de Hostify.')
  }
  const hasta = new Date(fila.expires_at).getTime()
  if (hasta <= Date.now()) {
    return no('Tu pase de 3 días ya terminó. Para jugar otra vez, abre uno nuevo en Hostify.', 410)
  }
  return NextResponse.json({ ok: true, hasta }, { headers: { 'Cache-Control': 'no-store' } })
}
