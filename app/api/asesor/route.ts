import Anthropic from '@anthropic-ai/sdk'
import { NextResponse, type NextRequest } from 'next/server'
import { instruccionesAsesor } from '@/lib/asesor'
import { ipDe, permitido } from '@/lib/limite'

/** El asesor del chat. Solo funciona si en Netlify existe ANTHROPIC_API_KEY;
 *  sin ella responde 503 y el botón del chat no aparece. */
export const dynamic = 'force-dynamic'

const MAX_TURNOS = 12 // mensajes que se mandan a Claude (los más recientes)
const MAX_LARGO = 800 // caracteres por mensaje de la persona

// Freno sencillo contra abusos: pocas consultas por minuto desde una misma conexión.
const visitas = new Map<string, number[]>()
function demasiadas(ip: string) {
  const ahora = Date.now()
  const recientes = (visitas.get(ip) ?? []).filter((t) => ahora - t < 60_000)
  recientes.push(ahora)
  visitas.set(ip, recientes)
  return recientes.length > 8
}

export async function GET() {
  return NextResponse.json({ activo: Boolean(process.env.ANTHROPIC_API_KEY) })
}

export async function POST(req: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) return NextResponse.json({ error: 'inactivo' }, { status: 503 })
  const ip = ipDe(req)
  if (demasiadas(ip)) return NextResponse.json({ error: 'espera' }, { status: 429 })
  // Tope por conexión y tope del día para todo el sitio: el chat no puede vaciar el saldo de la IA.
  if (!(await permitido(`asesor:${ip}`, 40, 3600)) || !(await permitido('asesor:todos', 600, 86400))) {
    return NextResponse.json({ error: 'espera' }, { status: 429 })
  }

  const body = await req.json().catch(() => null)
  const entrada: unknown[] = Array.isArray(body?.mensajes) ? body.mensajes : []
  const mensajes: Anthropic.Beta.BetaMessageParam[] = entrada
    .filter((m: any) => (m?.role === 'user' || m?.role === 'assistant') && typeof m?.content === 'string' && m.content.trim())
    .slice(-MAX_TURNOS)
    .map((m: any) => ({ role: m.role, content: String(m.content).slice(0, MAX_LARGO) }))
  // La conversación debe empezar y terminar con la persona.
  while (mensajes.length && mensajes[0].role !== 'user') mensajes.shift()
  if (!mensajes.length || mensajes[mensajes.length - 1].role !== 'user') {
    return NextResponse.json({ error: 'sin_pregunta' }, { status: 400 })
  }

  const client = new Anthropic()
  try {
    const r = await client.beta.messages.create({
      model: 'claude-opus-5-5',
      max_tokens: 1500,
      output_config: { effort: 'low' },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system: [{ type: 'text', text: instruccionesAsesor(), cache_control: { type: 'ephemeral' } }],
      messages: mensajes,
    })
    if (r.stop_reason === 'refusal') {
      return NextResponse.json({ texto: 'Prefiero no responder eso. ¿Te ayudo a elegir un test?' })
    }
    const texto = r.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === 'text')
      .map((b) => b.text)
      .join('\n')
      .trim()
    return NextResponse.json({ texto: texto || '¿Me cuentas un poco más de lo que buscas?' })
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return NextResponse.json({ error: 'espera' }, { status: 429 })
    if (error instanceof Anthropic.APIError) console.error(`Asesor: error ${error.status}: ${error.message}`)
    else console.error('Asesor: error de conexión', error)
    return NextResponse.json({ error: 'fallo' }, { status: 502 })
  }
}
