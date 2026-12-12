import { NextResponse, type NextRequest } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { firmaValida, nombreCookie } from '@/lib/intento'
import { BUCKET, CLAVES, nombreEnEstado } from '@/lib/informes'

/** La persona elige enviarle su informe a Michael. Solo quien tiene el test
 *  abierto en su navegador (la cookie firmada del intento) puede enviarlo. */
export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  const b = await req.json().catch(() => null)
  const intento = typeof b?.intento === 'string' ? b.intento.slice(0, 80) : ''
  if (!intento || !firmaValida(intento, req.cookies.get(nombreCookie(intento))?.value)) {
    return NextResponse.json({ error: 'sin_permiso' }, { status: 403 })
  }

  const { data: fila } = await supabaseAdmin
    .from('test_attempts')
    .select('test_id, user_id')
    .eq('id', intento)
    .maybeSingle()
  const prefijo = fila ? CLAVES[fila.test_id] : undefined
  if (!fila || !prefijo) return NextResponse.json({ error: 'sin_permiso' }, { status: 403 })

  // Solo las llaves de este test, y con un tamaño razonable.
  const estado: Record<string, string> = {}
  let total = 0
  for (const [k, v] of Object.entries(b?.estado && typeof b.estado === 'object' ? b.estado : {})) {
    if (typeof v !== 'string' || !k.startsWith(prefijo)) continue
    total += v.length
    estado[k] = v
  }
  if (!Object.keys(estado).length) return NextResponse.json({ error: 'sin_resultado' }, { status: 400 })
  if (total > 1_500_000) return NextResponse.json({ error: 'muy_grande' }, { status: 413 })

  let correo: string | null = null
  if (fila.user_id) {
    const { data } = await supabaseAdmin.auth.admin.getUserById(fila.user_id)
    correo = data?.user?.email ?? null
  }

  const registro = {
    intento,
    testId: fila.test_id,
    correo,
    nombre: nombreEnEstado(estado),
    recibido: new Date().toISOString(),
    estado,
  }
  const { error } = await supabaseAdmin.storage
    .from(BUCKET)
    .upload(`${fila.test_id}/${intento}.json`, Buffer.from(JSON.stringify(registro)), {
      contentType: 'application/json',
      upsert: true,
    })
  if (error) {
    console.error(`Informe: no se pudo guardar ${intento}: ${error.message}`)
    return NextResponse.json({ error: 'no_guardado' }, { status: 500 })
  }
  return NextResponse.json({ enviado: true })
}
