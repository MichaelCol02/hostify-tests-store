'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import type { MiniResultado, MiniTestDatos } from '@/lib/guias-datos'

/** Muestra gratis de un test: cinco preguntas y, al final, una definición corta.
 *  Todo pasa en el navegador: no pide datos ni guarda nada. */
export default function MiniTest({
  mini,
  testId,
  total,
  taller,
  pdf,
  acento,
}: {
  mini: MiniTestDatos
  testId: string
  /** Preguntas (o momentos) del test completo. */
  total: number
  taller: boolean
  pdf: string | null
  acento: string
}) {
  const [resp, setResp] = useState<number[]>([])
  const [paso, setPaso] = useState(0)
  const n = mini.preguntas.length
  const listo = paso >= n

  const res = useMemo(() => (listo ? calcular(mini, resp) : null), [listo, mini, resp])

  function elegir(i: number) {
    const sig = resp.slice(0, paso)
    sig[paso] = i
    setResp(sig)
    window.setTimeout(() => setPaso((p) => p + 1), 220)
  }

  if (res) {
    return (
      <div className="animate-fade-up">
        <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: acento }}>Tu resultado rápido</p>
        <h3 className={`mt-4 font-semibold leading-[1.02] tracking-tightest text-white ${res.ganador.titulo.length > 26 ? 'text-4xl sm:text-6xl' : 'text-5xl sm:text-7xl'}`}>{res.ganador.titulo}</h3>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{res.ganador.definicion}</p>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1.1fr,1fr]">
          <div className="rounded-3xl bg-white/[0.07] p-6 ring-1 ring-white/15 backdrop-blur-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">Lo que marcaste</p>
            <ul className="mt-4 space-y-4">
              {res.barras.map((b) => (
                <li key={b.titulo}>
                  <div className="flex items-baseline justify-between gap-4 text-base">
                    <span className={b.activo ? 'font-semibold text-white' : 'text-white/55'}>{b.titulo}</span>
                    {b.etiqueta && <span className="shrink-0 whitespace-nowrap text-xs text-white/50">{b.etiqueta}</span>}
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.max(b.pct, 4)}%`, background: b.activo ? acento : 'rgba(255,255,255,.35)' }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-white/[0.11] p-6 ring-1 ring-white/25 backdrop-blur-xl">
            <p className="flex items-baseline gap-2">
              <span className="font-display text-6xl font-semibold leading-none tracking-tightest text-white">{n}</span>
              <span className="text-base font-semibold text-white/60">de {total} {taller ? 'momentos' : 'preguntas'}</span>
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: acento }}>
              {taller ? 'En el taller completo' : 'El test completo te dice'}
            </p>
            <p className="mt-2 text-base leading-relaxed text-white/80">{capital(res.ganador.falta)}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href={`/tests/${testId}#empezar`} className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-base font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-white/90">
            {taller ? 'Quiero hacer el taller completo' : 'Quiero mi resultado completo'}
          </Link>
          {pdf && (
            <a href={pdf} download className="inline-flex items-center gap-2 rounded-full px-6 py-4 text-base font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/10">
              Descargar la guía en PDF
            </a>
          )}
          <button type="button" onClick={() => { setResp([]); setPaso(0) }} className="text-base font-semibold text-white/60 underline-offset-4 hover:text-white hover:underline">
            Repetir
          </button>
        </div>
        <p className="mt-6 text-xs text-white/45">Es una muestra orientativa de {n} preguntas, no el resultado del test. No guardamos tus respuestas.</p>
      </div>
    )
  }

  const p = mini.preguntas[paso]
  return (
    <div>
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: acento }}>Muestra gratis · sin registro</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-tighter text-white sm:text-5xl">{mini.titulo}</h2>
        </div>
        <p className="shrink-0 text-right" aria-label={`Pregunta ${paso + 1} de ${n}`}>
          <span className="font-display text-6xl font-semibold leading-none tracking-tightest text-white sm:text-8xl">{paso + 1}</span>
          <span className="text-base font-semibold text-white/50">/{n}</span>
        </p>
      </div>

      <div className="mt-6 flex gap-2" aria-hidden="true">
        {mini.preguntas.map((_, i) => (
          <span key={i} className="h-1 flex-1 rounded-full transition-colors duration-500" style={{ background: i <= paso ? acento : 'rgba(255,255,255,.15)' }} />
        ))}
      </div>

      <div key={paso} className="mt-8 animate-fade-up">
        <p className="text-xl font-semibold leading-snug text-white sm:text-2xl">{p.q}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {p.opciones.map((o, i) => {
            const marcada = resp[paso] === i
            return (
              <button
                key={i}
                type="button"
                onClick={() => elegir(i)}
                aria-pressed={marcada}
                className={`rounded-2xl px-6 py-4 text-left text-base leading-relaxed text-white ring-1 backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/[0.16] ${marcada ? 'bg-white/[0.2] ring-white/60' : 'bg-white/[0.07] ring-white/15'}`}
              >
                {o.t}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between text-xs text-white/50">
        {paso > 0 ? (
          <button type="button" onClick={() => setPaso(paso - 1)} className="font-semibold hover:text-white">← Anterior</button>
        ) : (
          <span>Toca la opción que más se parece a ti.</span>
        )}
        <span>Menos de 1 minuto</span>
      </div>
    </div>
  )
}

interface Barra { titulo: string; pct: number; activo: boolean; etiqueta?: string }

function calcular(mini: MiniTestDatos, resp: number[]): { ganador: MiniResultado; barras: Barra[] } {
  const elegidas = mini.preguntas.map((p, i) => p.opciones[resp[i]] ?? p.opciones[0])
  if (mini.tipo === 'nivel') {
    const puntos = elegidas.reduce((s, o) => s + (o.p ?? 0), 0)
    const max = mini.preguntas.length * 3
    let ganador = mini.resultados[0]
    for (const r of mini.resultados) if (puntos >= (r.min ?? 0)) ganador = r
    const barras = mini.resultados.map((r, i) => {
      const hasta = (mini.resultados[i + 1]?.min ?? max + 1) - 1
      const activo = r === ganador
      return { titulo: r.titulo, activo, pct: activo ? 100 : puntos > hasta ? 100 : 0, etiqueta: activo ? 'Aquí apuntan tus respuestas' : undefined }
    })
    return { ganador, barras }
  }
  const cuenta: Record<string, number> = {}
  elegidas.forEach((o) => { if (o.k) cuenta[o.k] = (cuenta[o.k] ?? 0) + 1 })
  const top = Math.max(...Object.values(cuenta))
  // En empate gana el perfil que marcaste más al final.
  const ultima = [...elegidas].reverse().find((o) => o.k && cuenta[o.k] === top)
  const ganador = mini.resultados.find((r) => r.k === ultima?.k) ?? mini.resultados[0]
  const barras = mini.resultados
    .map((r) => ({ titulo: corto(r.titulo), pct: ((cuenta[r.k ?? ''] ?? 0) / mini.preguntas.length) * 100, activo: r === ganador, etiqueta: `${cuenta[r.k ?? ''] ?? 0} de ${mini.preguntas.length}` }))
    .sort((a, b) => b.pct - a.pct)
  return { ganador, barras }
}

/** «Tu casa: Pioneros» → «Pioneros», para que la lista de barras se lea rápido. */
function corto(s: string) {
  const i = s.indexOf(': ')
  return i > 0 && i < 24 ? capital(s.slice(i + 2)) : s
}

function capital(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
