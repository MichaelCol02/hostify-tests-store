import Anthropic from '@anthropic-ai/sdk'
import { NextResponse, type NextRequest } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { firmaValida, nombreCookie } from '@/lib/intento'
import { ESQUEMAS, INSTRUCCIONES, mensajeDatos, type Parte } from '@/lib/oratoria-ia'
import { ipDe, permitido } from '@/lib/limite'

/** Análisis con IA del test de oratoria. Solo lo usa quien tiene abierto ese
 *  test en su navegador: la misma cookie firmada que deja ver el test. Las
 *  respuestas se mandan a Claude y no se guardan aquí. */
export const dynamic = 'force-dynamic'

// Cada intento puede pedir el análisis unas pocas veces (dos partes por análisis).
const USOS_POR_INTENTO = 6
const usos = new Map<string, number>()

export async function GET() {
  return NextResponse.json({ activo: Boolean(process.env.ANTHROPIC_API_KEY) })
}

export async function POST(req: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) return NextResponse.json({ error: 'inactivo' }, { status: 503 })

  const body = await req.json().catch(() => null)
  const intento = typeof body?.intento === 'string' ? body.intento.slice(0, 80) : ''
  const parte = body?.parte as Parte
  if (!intento || !(parte in INSTRUCCIONES)) return NextResponse.json({ error: 'pedido_invalido' }, { status: 400 })

  if (!firmaValida(intento, req.cookies.get(nombreCookie(intento))?.value)) {
    return NextResponse.json({ error: 'sin_permiso' }, { status: 403 })
  }
  const { data: fila } = await supabaseAdmin
    .from('test_attempts')
    .select('test_id, expires_at')
    .eq('id', intento)
    .maybeSingle()
  if (!fila || fila.test_id !== 'oratoria') return NextResponse.json({ error: 'sin_permiso' }, { status: 403 })
  if (new Date(fila.expires_at).getTime() <= Date.now()) return NextResponse.json({ error: 'vencido' }, { status: 410 })

  const veces = (usos.get(intento) ?? 0) + 1
  if (veces > USOS_POR_INTENTO) return NextResponse.json({ error: 'limite' }, { status: 429 })
  usos.set(intento, veces)
  if (!(await permitido(`oratoria:${intento}`, USOS_POR_INTENTO, 30 * 86400))) return NextResponse.json({ error: 'limite' }, { status: 429 })

  const contenido = mensajeDatos(body?.datos)
  if (!contenido) return NextResponse.json({ error: 'sin_datos' }, { status: 400 })

  const client = new Anthropic()
  const stream = client.beta.messages.stream({
    model: 'claude-opus-5-5',
    max_tokens: 6000,
    output_config: { effort: 'low', format: { type: 'json_schema', schema: ESQUEMAS[parte] } },
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    system: [{ type: 'text', text: INSTRUCCIONES[parte], cache_control: { type: 'ephemeral' } }],
    messages: [{ role: 'user', content: contenido }],
  } as any)

  // Se responde en vivo: así la función sigue despierta mientras Claude escribe.
  // Un espacio inicial no cambia el JSON y abre la respuesta de una vez.
  const codificar = new TextEncoder()
  const cuerpo = new ReadableStream<Uint8Array>({
    async start(ctrl) {
      ctrl.enqueue(codificar.encode(' '))
      try {
        for await (const ev of stream as AsyncIterable<any>) {
          if (ev.type === 'content_block_delta' && ev.delta?.type === 'text_delta') {
            ctrl.enqueue(codificar.encode(ev.delta.text))
          }
        }
        const final = await stream.finalMessage()
        if (final.stop_reason === 'refusal' || final.stop_reason === 'max_tokens') {
          console.error(`Oratoria IA: terminó con ${final.stop_reason}`)
          ctrl.enqueue(codificar.encode('\n#incompleto'))
        }
      } catch (error) {
        if (error instanceof Anthropic.APIError) console.error(`Oratoria IA: error ${error.status}: ${error.message}`)
        else console.error('Oratoria IA: error de conexión', error)
        ctrl.enqueue(codificar.encode('\n#error'))
      }
      ctrl.close()
    },
  })
  return new Response(cuerpo, {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  })
}
