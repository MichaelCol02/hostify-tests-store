import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { getCatalogTest } from '@/lib/catalog'
import { BUCKET, CLAVES, esAdmin, firmarVista } from '@/lib/informes'

/** Lista de informes recibidos, solo para Michael. */
export const dynamic = 'force-dynamic'

const HORAS = 6

export async function GET(req: NextRequest) {
  const token = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '')
  if (!token) return NextResponse.json({ error: 'sin_sesion' }, { status: 401 })
  const cliente = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || '', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '')
  const { data: quien } = await cliente.auth.getUser(token)
  if (!(await esAdmin(quien?.user?.email))) return NextResponse.json({ error: 'sin_permiso' }, { status: 403 })

  const vence = Date.now() + HORAS * 3_600_000
  const carpetas = Array.from(new Set(Object.keys(CLAVES)))
  const lista = await Promise.all(
    carpetas.map(async (testId) => {
      const { data: archivos } = await supabaseAdmin.storage.from(BUCKET).list(testId, { limit: 1000 })
      return Promise.all(
        (archivos ?? [])
          .filter((a) => a.name.endsWith('.json'))
          .map(async (a) => {
            const archivo = `${testId}/${a.name}`
            const { data } = await supabaseAdmin.storage.from(BUCKET).download(archivo)
            const r = data ? JSON.parse(await data.text()) : {}
            return {
              archivo,
              testId,
              test: getCatalogTest(testId)?.name ?? testId,
              nombre: r.nombre ?? null,
              correo: r.correo ?? null,
              recibido: r.recibido ?? a.created_at,
              ver: `/informe/ver?f=${encodeURIComponent(archivo)}&e=${vence}&s=${firmarVista(archivo, vence)}`,
            }
          })
      )
    })
  )
  const todos = lista.flat().sort((a, b) => String(b.recibido).localeCompare(String(a.recibido)))
  return NextResponse.json({ informes: todos })
}
