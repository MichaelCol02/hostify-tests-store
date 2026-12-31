import { randomUUID } from 'crypto'
import { NextResponse, type NextRequest } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { ipDe, permitido } from '@/lib/limite'

/** Recibe testimonios de personas que han trabajado con Michael. Se guardan en
 *  un espacio privado (no en la página): él decide cuáles se publican. */
export const dynamic = 'force-dynamic'

const visitas = new Map<string, number[]>()
function demasiadas(ip: string) {
  const ahora = Date.now()
  const recientes = (visitas.get(ip) ?? []).filter((t) => ahora - t < 3_600_000)
  recientes.push(ahora)
  visitas.set(ip, recientes)
  return recientes.length > 6
}

const texto = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function POST(req: NextRequest) {
  const ip = ipDe(req)
  if (demasiadas(ip) || !(await permitido(`testimonio:${ip}`, 6, 3600))) return NextResponse.json({ error: 'espera' }, { status: 429 })

  const b = await req.json().catch(() => null)
  const nombre = texto(b?.nombre, 80)
  const testimonio = texto(b?.testimonio, 1500)
  if (!nombre || testimonio.length < 20) return NextResponse.json({ error: 'faltan_datos' }, { status: 400 })

  const id = `${new Date().toISOString().slice(0, 10)}-${randomUUID().slice(0, 8)}`
  let foto: string | null = null

  // La foto llega ya reducida desde el navegador, como JPG en base64.
  const datosFoto = typeof b?.foto === 'string' ? b.foto.match(/^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/) : null
  if (datosFoto) {
    const bytes = Buffer.from(datosFoto[1], 'base64')
    if (bytes.length > 0 && bytes.length < 2_500_000 && bytes[0] === 0xff && bytes[1] === 0xd8) {
      const { error } = await supabaseAdmin.storage
        .from('testimonios')
        .upload(`${id}.jpg`, bytes, { contentType: 'image/jpeg', upsert: false })
      if (!error) foto = `${id}.jpg`
      else console.error(`Testimonio: no se pudo guardar la foto: ${error.message}`)
    }
  }

  const registro = {
    id,
    recibido: new Date().toISOString(),
    nombre,
    ciudad: texto(b?.ciudad, 80),
    cargo: texto(b?.cargo, 120),
    relacion: texto(b?.relacion, 80),
    detalle: texto(b?.detalle, 160),
    antes: texto(b?.antes, 600),
    testimonio,
    estrellas: Math.max(0, Math.min(5, Number(b?.estrellas) || 0)),
    contacto: texto(b?.contacto, 120),
    publicarNombre: b?.publicarNombre === true,
    publicarFoto: b?.publicarFoto === true && !!foto,
    foto,
  }

  const { error } = await supabaseAdmin.storage
    .from('testimonios')
    .upload(`${id}.json`, Buffer.from(JSON.stringify(registro, null, 2)), { contentType: 'application/json', upsert: false })
  if (error) {
    console.error(`Testimonio: no se pudo guardar: ${error.message}`)
    return NextResponse.json({ error: 'no_guardado' }, { status: 500 })
  }
  return NextResponse.json({ guardado: true })
}
