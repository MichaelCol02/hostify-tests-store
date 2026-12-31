'use client'

import Link from 'next/link'
import { useState } from 'react'
import { publicados } from '@/lib/catalog'
import { formatPrecio, getTestPrice } from '@/lib/pricing'
import { TONOS, tonoDe } from '@/lib/tonos'
import { minutosDe, PREGUNTA_PARA, PREGUNTA_QUE, PREGUNTA_RITMO, type Para, type Ritmo } from '@/lib/seleccion'
import Portada from './Portada'

/** Cada camino tiene su color, el mismo de su familia en el catálogo. */
const COLOR: Record<Para, string> = { yo: TONOS.autoconocimiento.c, pareja: TONOS.amor.c, hijos: TONOS.familia.c, trabajo: TONOS.liderazgo.c }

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
  const color = para ? COLOR[para] : '#FF6B2C'

  const reiniciar = () => {
    setPara(null)
    setQue(null)
    setRitmo(null)
  }

  return (
    <div className="relative overflow-hidden rounded-[2.5rem] bg-white/60 p-6 shadow-lift ring-1 ring-white/80 backdrop-blur-2xl sm:p-10">
      {/* Luz ambiental que se mueve despacio detrás del vidrio. */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand/25 blur-3xl motion-safe:animate-deriva" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full blur-3xl transition-colors duration-700 motion-safe:animate-deriva-b" style={{ background: `${color}33` }} />

      <div className="relative flex flex-wrap items-end justify-between gap-6">
        <div className="flex items-center gap-6">
          <span aria-hidden="true" className="eleg-tres relative flex h-24 w-24 shrink-0 items-center justify-center rounded-[2rem] bg-white/70 shadow-lift ring-1 ring-white sm:h-32 sm:w-32">
            <span key={paso} className="text-gradient animate-fade-up font-display text-7xl font-semibold leading-none tracking-tightest sm:text-8xl">{paso < 3 ? 3 - paso : '✓'}</span>
          </span>
          <div>
            <p className="eyebrow">¿No sabes cuál elegir?</p>
            <h2 className="mt-2 text-3xl font-semibold leading-tight tracking-tighter sm:text-5xl">
              {paso === 0 ? 'Te lo decimos en 3 toques.' : paso === 1 ? 'Faltan 2 toques.' : paso === 2 ? 'Un toque más.' : 'Este es tu test.'}
            </h2>
            <p className="mt-2 text-base text-ink-500">{paso < 3 ? 'Sin registro. En 20 segundos sabes por dónde empezar.' : 'Elegido según lo que nos contaste.'}</p>
          </div>
        </div>
        <ol className="flex items-center gap-2" aria-label={`Paso ${Math.min(paso + 1, 3)} de 3`}>
          {['Para quién', 'Qué buscas', 'Cómo'].map((t, i) => (
            <li key={t} className={`flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-xs font-semibold transition-all duration-500 ${i === paso ? 'bg-ink text-white shadow-soft' : i < paso ? 'bg-brand-soft text-brand-deep' : 'bg-white/60 text-ink-400 ring-1 ring-black/5'}`}>
              <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${i === paso ? 'bg-brand text-white' : i < paso ? 'bg-brand text-white' : 'bg-ink-100 text-ink-400'}`}>{i < paso ? '✓' : i + 1}</span>
              <span className={i === paso ? '' : 'hidden sm:inline'}>{t}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="relative mt-8 min-h-[14rem]">
        {paso === 0 && (
          <Paso titulo="¿Para quién es?" pista="Toca una opción para empezar">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {PREGUNTA_PARA.map((o, i) => (
                <button
                  key={o.id}
                  onClick={() => setPara(o.id)}
                  className="opcion eleg-turno group relative overflow-hidden text-left"
                  style={{ '--c': COLOR[o.id], '--turno': `${i * 1.6}s`, animationDelay: `${i * 90}ms` } as React.CSSProperties}
                >
                  <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-25 blur-2xl transition-opacity duration-500 group-hover:opacity-60" style={{ background: COLOR[o.id] }} />
                  <span className="eleg-ico relative flex h-14 w-14 items-center justify-center rounded-2xl text-2xl text-white shadow-soft transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-6 group-hover:scale-110" style={{ background: `linear-gradient(135deg, ${COLOR[o.id]}, ${COLOR[o.id]}bb)` }}>
                    {o.ico}
                  </span>
                  <span className="relative mt-6 block text-xl font-semibold tracking-tight">{o.t}</span>
                  <span className="relative block text-base text-ink-500">{o.d}</span>
                  <span className="relative mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.16em] transition-all duration-300 group-hover:gap-3" style={{ color: COLOR[o.id] }}>
                    Elegir <span aria-hidden="true">→</span>
                  </span>
                </button>
              ))}
            </div>
          </Paso>
        )}

        {paso === 1 && para && (
          <Paso titulo="¿Qué quieres lograr?" atras={() => setPara(null)}>
            <div className="grid gap-3 sm:grid-cols-2">
              {PREGUNTA_QUE[para].map((o, i) => (
                <button key={o.t} onClick={() => setQue(i)} className="opcion group flex items-center justify-between gap-4 text-left" style={{ '--c': color, animationDelay: `${i * 70}ms` } as React.CSSProperties}>
                  <span className="text-base font-semibold sm:text-lg">{o.t}</span>
                  <span className="eleg-flecha flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink-100 text-ink-400 transition-all duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                </button>
              ))}
            </div>
          </Paso>
        )}

        {paso === 2 && (
          <Paso titulo="¿Cómo lo quieres?" atras={() => setQue(null)}>
            <div className="grid gap-3 sm:grid-cols-2">
              {PREGUNTA_RITMO.map((o, i) => (
                <button key={o.id} onClick={() => setRitmo(o.id)} className="opcion group flex items-center gap-4 text-left" style={{ '--c': color, animationDelay: `${i * 70}ms` } as React.CSSProperties}>
                  <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl text-white transition-transform duration-500 group-hover:scale-110" style={{ background: color }}>{o.id === 'rapido' ? '⚡' : '◎'}</span>
                  <span>
                    <span className="block text-xl font-semibold tracking-tight">{o.t}</span>
                    <span className="block text-base text-ink-500">{o.d}</span>
                  </span>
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
                  <span className="eleg-brillo relative overflow-hidden rounded-full bg-brand px-6 py-3 text-base font-semibold text-white shadow-glow transition group-hover:translate-x-1">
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
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          padding: 1.5rem;
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.9), 0 8px 24px -16px rgba(0, 0, 0, 0.25);
          transition: box-shadow 0.35s, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), background 0.35s;
          animation: eleg-entra 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        :global(.opcion:hover),
        :global(.opcion:focus-visible) {
          background: #fff;
          box-shadow: inset 0 0 0 2px var(--c, #111), 0 24px 48px -20px var(--c, rgba(0, 0, 0, 0.4));
          transform: translateY(-6px);
        }
        :global(.opcion:hover .eleg-flecha) {
          background: var(--c, #111);
          color: #fff;
        }
        :global(.opcion:active) {
          transform: translateY(-2px) scale(0.98);
        }
        /* Mientras nadie toca, las tarjetas se turnan para invitar al toque. */
        :global(.eleg-turno) {
          animation: eleg-entra 0.7s cubic-bezier(0.16, 1, 0.3, 1) both, eleg-turno 6.4s cubic-bezier(0.45, 0, 0.2, 1) var(--turno, 0s) infinite;
        }
        :global(.eleg-turno:hover) {
          animation-play-state: paused;
        }
        :global(.eleg-turno .eleg-ico) {
          animation: eleg-ico 6.4s cubic-bezier(0.45, 0, 0.2, 1) var(--turno, 0s) infinite;
        }
        :global(.eleg-tres::after) {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          box-shadow: 0 0 0 0 rgba(255, 107, 44, 0.45);
          animation: eleg-pulso 2.4s ease-out infinite;
        }
        :global(.eleg-brillo::after) {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(105deg, transparent 35%, rgba(255, 255, 255, 0.55) 50%, transparent 65%);
          transform: translateX(-120%);
          animation: eleg-brillo 2.8s ease-in-out infinite;
        }
        :global(.eleg-mano) {
          animation: eleg-mano 1.6s ease-in-out infinite;
        }
        @keyframes eleg-entra {
          from { opacity: 0; transform: translateY(20px) scale(0.96); }
          to { opacity: 1; transform: none; }
        }
        @keyframes eleg-turno {
          0%, 4% { box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.9), 0 8px 24px -16px rgba(0, 0, 0, 0.25); translate: 0 0; }
          10%, 20% { box-shadow: inset 0 0 0 2px var(--c), 0 24px 48px -20px var(--c); translate: 0 -6px; }
          28%, 100% { box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.9), 0 8px 24px -16px rgba(0, 0, 0, 0.25); translate: 0 0; }
        }
        @keyframes eleg-ico {
          0%, 4% { rotate: 0deg; scale: 1; }
          12% { rotate: -8deg; scale: 1.12; }
          18% { rotate: 6deg; scale: 1.12; }
          28%, 100% { rotate: 0deg; scale: 1; }
        }
        @keyframes eleg-pulso {
          0% { box-shadow: 0 0 0 0 rgba(255, 107, 44, 0.45); }
          70%, 100% { box-shadow: 0 0 0 20px rgba(255, 107, 44, 0); }
        }
        @keyframes eleg-brillo {
          0%, 55% { transform: translateX(-120%); }
          100% { transform: translateX(120%); }
        }
        @keyframes eleg-mano {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>
    </div>
  )
}

function Paso({ titulo, pista, atras, children }: { titulo: string; pista?: string; atras?: () => void; children: React.ReactNode }) {
  return (
    <div key={titulo} className="animate-fade-up">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {atras && (
            <button onClick={atras} aria-label="Volver" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/70 ring-1 ring-black/10 transition hover:-translate-x-0.5 hover:bg-white">
              ←
            </button>
          )}
          <p className="text-xl font-semibold tracking-tight text-ink">{titulo}</p>
        </div>
        {pista && (
          <p className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white shadow-soft">
            <span aria-hidden="true" className="eleg-mano inline-block">👇</span>
            {pista}
          </p>
        )}
      </div>
      {children}
    </div>
  )
}
