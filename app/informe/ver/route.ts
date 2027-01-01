import { NextResponse, type NextRequest } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { BUCKET, vistaValida } from '@/lib/informes'
import { conCreditos } from '@/lib/creditos'
import { conContexto, conVista, testInterno, versionAnterior } from '@/lib/tests-internos'

/** Muestra un informe recibido, dibujado por el mismo test. Las respuestas se
 *  cargan en una memoria aparte, así no tocan los tests de quien lo abre. */
export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams
  const archivo = p.get('f') ?? ''
  const vence = Number(p.get('e'))
  if (!/^[a-z0-9-]+\/[a-zA-Z0-9-]+\.json$/.test(archivo) || !vistaValida(archivo, vence, p.get('s'))) {
    return new NextResponse('Este enlace venció. Vuelve a tu lista de informes y ábrelo otra vez.', { status: 403 })
  }
  const { data } = await supabaseAdmin.storage.from(BUCKET).download(archivo)
  if (!data) return new NextResponse('No encontramos este informe.', { status: 404 })
  const registro = JSON.parse(await data.text())
  const interno = testInterno(`interno:${registro.testId}`)
  if (!interno) return new NextResponse('Este test ya no existe.', { status: 404 })

  const memoria = `<script>window.HOSTIFY_SOLO_INFORME=true;(function(){var m=${JSON.stringify(registro.estado ?? {}).replace(/</g, '\\u003c')};
var s={getItem:function(k){return Object.prototype.hasOwnProperty.call(m,k)?m[k]:null},setItem:function(k,v){m[k]=String(v)},
removeItem:function(k){delete m[k]},clear:function(){m={}},key:function(i){return Object.keys(m)[i]||null},get length(){return Object.keys(m).length}};
try{Object.defineProperty(window,'localStorage',{value:s,configurable:true})}catch(e){}})();</script>`

  let html = versionAnterior(registro.testId, registro.estado ?? {}) ?? interno.html
  if (interno.pareja) html = conContexto(html, { pareja: true, invitado: false, invitacion: null })
  html = conVista(conCreditos(html, registro.testId))
  html = html.includes('<head>') ? html.replace('<head>', `<head>${memoria}`) : memoria + html

  return new NextResponse(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      // El informe trae datos escritos por quien lo envió: se dibuja aislado, sin acceso a la sesión de la tienda.
      'Content-Security-Policy': 'sandbox allow-scripts allow-modals allow-popups allow-downloads',
      'Cache-Control': 'private, no-store, max-age=0',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  })
}
