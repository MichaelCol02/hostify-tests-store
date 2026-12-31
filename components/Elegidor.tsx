'use client'

import Link from 'next/link'
import { useState } from 'react'
import { publicados } from '@/lib/catalog'
import { formatPrecio, getTestPrice } from '@/lib/pricing'
import { tonoDe } from '@/lib/tonos'
import { minutosDe, PREGUNTA_PARA, PREGUNTA_QUE, PREGUNTA_RITMO, type Para, type Ritmo } from '@/lib/seleccion'
import Portada from './Portada'

/** Tres toques y una recomendación: para quién, qué quieres y cuánto tiempo
 *  tienes. Sale un test, y dos alternativas por si ese no te convence. */
export default function Elegidor() {
  const [para, setPara] = useState<Para | null>(null)
  const [que, setQue] = useState<number | null>(null)
  const [ritmo, setRitmo] = useState<Ritmo | null>(null)
  const paso = !para ? 0 : que === null ? 1 : !ritmo ? 2 : 3

  const catalogo = publicados()
  let elegidos = para !== null && que !== null ? PREGUNTA_QUE[para][que].tests.map((id) => catalogo.find((t) => t.id === id)).filter((t): t is NonNullable<typeof t> => !!t) : []
  // «Algo rápido» sube el más corto; «lo más completo» deja la recomendación de base.
  if (ritmo === 'rapido' && elegidos.length) {
    const corto = elegidos.reduce((a, b) => (minutosDe(b.duration) < minutosDe(a.duration) ? b : a))
    if (minutosDe(corto.duration) + 3 <= minutosDe(elegidos[0].duration)) elegidos = [corto, ...elegidos.filter((t) => t !== corto)]
  }
  const [principal, ...otros] = elegidos

  const reiniciar = () => {
    setPara(null)
    setQue(null)
    setRitmo(null)
  }

  return (
    <div className="relative overflow-hidden rounded-[2.5rem] bg-white/60 p-6 shadow-lift ring-1 ring-white/80 backdrop-blur-2xl sm:p-10">
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand/15 blur-3xl" />

      <div className="relative flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <span aria-hidden="true" className="text-gradient font-display text-7xl font-semibold leading-none tracking-tightest sm:text-8xl">3</span>
          <div>
            <p className="eyebrow">¿No sabes cuál elegir?</p>
            <h2 className="mt-2 text-2xl font-semibold leading-tight sm:text-4xl">Te lo decimos en 3 toques.</h2>
          </div>
        </div>
        <div className="flex items-center gap-1.5" aria-label={`Paso ${Math.min(paso + 1, 3)} de 3`}>
          {[0, 1, 2].map((i) => (
            <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i < paso ? 'w-8 bg-brand' : i === paso ? 'w-8 bg-ink' : 'w-4 bg-ink-300'}`} />
          ))}
        </div>
      </div>

      <div className="relative mt-8 min-h-[14rem]">
        {paso === 0 && (
          <Paso titulo="¿Para quién es?">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {PREGUNTA_PARA.map((o) => (
                <button key={o.id} onClick={() => setPara(o.id)} className="opcion group text-left">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink-100 text-xl transition group-hover:bg-brand group-hover:text-white">{o.ico}</span>
                  <span className="mt-4 block text-lg font-semibold">{o.t}</span>
                  <span className="block text-sm text-ink-500">{o.d}</span>
                </button>
              ))}
            </div>
          </Paso>
        )}

        {paso === 1 && para && (
          <Paso titulo="¿Qué quieres lograr?" atras={() => setPara(null)}>
            <div className="grid gap-3 sm:grid-cols-2">
              {PREGUNTA_QUE[para].map((o, i) => (
                <button key={o.t} onClick={() => setQue(i)} className="opcion group flex items-center justify-between gap-3 text-left">
                  <span className="text-base font-semibold sm:text-lg">{o.t}</span>
                  <span className="text-ink-300 transition group-hover:text-brand" aria-hidden="true">→</span>
                </button>
              ))}
            </div>
          </Paso>
        )}

        {paso === 2 && (
          <Paso titulo="¿Cómo lo quieres?" atras={() => setQue(null)}>
            <div className="grid gap-3 sm:grid-cols-2">
              {PREGUNTA_RITMO.map((o) => (
                <button key={o.id} onClick={() => setRitmo(o.id)} className="opcion text-left">
                  <span className="block text-lg font-semibold">{o.t}</span>
                  <span className="block text-sm text-ink-500">{o.d}</span>
                </button>
              ))}
            </div>
          </Paso>
        )}

        {paso === 3 && principal && (
          <div className="animate-fade-up">
            <p className="text-sm font-semibold text-ink-500">Tu test es:</p>
            <Link
              href={`/tests/${principal.id}`}
              className="group mt-3 grid overflow-hidden rounded-[2rem] bg-ink-900 text-white shadow-lift transition hover:-translate-y-0.5 md:grid-cols-[1fr,1.1fr]"
            >
              <Portada id={principal.id} nombre={principal.name} className="aspect-[16/10] h-full" />
              <div className="flex flex-col justify-center p-7 sm:p-9">
                <p className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: tonoDe(principal.id).c }}>
                  {principal.kicker}
                </p>
                <h3 className="mt-2 text-2xl font-semibold leading-tight text-white sm:text-3xl">{principal.name}</h3>
                <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-white/65">{principal.description}</p>
                <p className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-white/55">
                  <span>
                    {principal.duration} · <span className="font-semibold text-white">{formatPrecio(getTestPrice(principal.credits))}</span>
                  </span>
                  <span className="rounded-full bg-brand px-5 py-2.5 font-semibold text-white shadow-glow transition group-hover:translate-x-0.5">
                    Ver este test →
                  </span>
                </p>
              </div>
            </Link>

            {otros.length > 0 && (
              <>
                <p className="mt-7 text-sm font-semibold text-ink-500">Si buscas otra cosa, también te puede servir:</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {otros.map((t) => (
                    <Link key={t.id} href={`/tests/${t.id}`} className="group flex items-center gap-4 rounded-3xl p-2.5 ring-1 ring-black/[0.07] transition hover:bg-ink-50 hover:ring-black/15">
                      <div className="h-14 w-20 shrink-0 overflow-hidden rounded-2xl">
                        <Portada id={t.id} nombre={t.name} escala={0.6} className="h-full w-full" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-semibold">{t.name}</p>
                        <p className="text-sm text-ink-500">{t.duration}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}
            <button onClick={reiniciar} className="mt-6 text-sm font-semibold text-ink-500 hover:text-ink">
              ↺ Empezar de nuevo
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        :global(.opcion) {
          border-radius: 1.5rem;
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          padding: 1.5rem;
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.9), 0 8px 24px -16px rgba(0, 0, 0, 0.25);
          transition: box-shadow 0.25s, transform 0.25s, background 0.25s;
        }
        :global(.opcion:hover) {
          background: #fff;
          box-shadow: inset 0 0 0 1.5px #111, 0 12px 30px -16px rgba(0, 0, 0, 0.35);
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  )
}

function Paso({ titulo, atras, children }: { titulo: string; atras?: () => void; children: React.ReactNode }) {
  return (
    <div key={titulo} className="animate-fade-up">
      <div className="mb-4 flex items-center gap-3">
        {atras && (
          <button onClick={atras} aria-label="Volver" className="flex h-8 w-8 items-center justify-center rounded-full ring-1 ring-black/10 hover:bg-ink-100">
            ←
          </button>
        )}
        <p className="text-lg font-semibold text-ink-700">{titulo}</p>
      </div>
      {children}
    </div>
  )
}
