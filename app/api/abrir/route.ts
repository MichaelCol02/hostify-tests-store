import { NextResponse, NextRequest } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { firmarIntento, nombreCookie } from '@/lib/intento'
import { diasDeAcceso } from '@/lib/acceso'

/** Entrega el permiso para ver un test ya pagado: comprueba que el intento sea
 *  de quien lo pide y deja una cookie firmada en ESE navegador. Sin ella,
 *  /t/<intento> no abre nada, por más que alguien tenga el enlace. */
export async function POST(req: NextRequest) {
  const { attemptId } = await req.json().catch(() => ({ attemptId: undefined }))
  if (typeof attemptId !== 'string' || !attemptId) {
    return NextResponse.json({ error: 'falta_intento' }, { status: 400 })
  }

  const token = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '')
  if (!token) return NextResponse.json({ error: 'sin_sesion' }, { status: 401 })

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  )
  const { data: sesion } = await supabase.auth.getUser(token)
  const userId = sesion?.user?.id
  if (!userId) return NextResponse.json({ error: 'sin_sesion' }, { status: 401 })

  const { data: intento } = await supabaseAdmin
    .from('test_attempts')
    .select('id, user_id, test_id, started_at, expires_at')
    .eq('id', attemptId)
    .maybeSingle()

  if (!intento || intento.user_id !== userId) {
    return NextResponse.json({ error: 'intento_ajeno' }, { status: 403 })
  }

  if (new Date(intento.expires_at).getTime() <= Date.now()) {
    return NextResponse.json({ error: 'vencido' }, { status: 410 })
  }

  // La base abre todo por 24 horas; los tests largos se extienden aquí, contando
  // desde que se empezó. Nunca revive uno vencido ni acorta uno que dura más.
  let expira: string = intento.expires_at
  const dias = diasDeAcceso(intento.test_id)
  if (dias) {
    const hasta = new Date(intento.started_at).getTime() + dias * 86_400_000
    if (hasta > new Date(expira).getTime() + 60_000) {
      const nueva = new Date(hasta).toISOString()
      const { error } = await supabaseAdmin.from('test_attempts').update({ expires_at: nueva }).eq('id', attemptId)
      if (error) console.error(`No se pudo extender ${attemptId}: ${error.message}`)
      else expira = nueva
    }
  }
  const quedan = Math.floor((new Date(expira).getTime() - Date.now()) / 1000)

  const res = NextResponse.json({ listo: true, expira })
  res.cookies.set(nombreCookie(attemptId), firmarIntento(attemptId), {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: quedan,
  })
  return res
}
