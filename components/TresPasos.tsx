import type { CSSProperties } from 'react'
import Portada from './Portada'
import { publicados } from '@/lib/catalog'
import { TONOS } from '@/lib/tonos'

/** Los tres pasos, vivos: arriba una barra que avanza de paso en paso, y en cada
 *  tarjeta una escena pequeña que muestra lo que pasa (elegir, responder, leer).
 *  Todo es CSS; con «reducir movimiento» queda quieto y completo. */
const PASOS = [
  { n: '1', c: TONOS.amor.c, title: 'Elige tu test', body: 'El que más te hable hoy: sobre ti, tu pareja, tus hijos o tu equipo. Pagas una sola vez, sin suscripción.' },
  { n: '2', c: TONOS.familia.c, title: 'Responde con calma', body: 'Desde tu celular, a tu ritmo. Tienes 24 horas: puedes cerrar y volver sin pagar otra vez.' },
  { n: '3', c: TONOS.autoconocimiento.c, title: 'Recibe tu lectura', body: 'Apenas terminas: tu resultado explicado en palabras sencillas y pasos concretos para vivirlo en casa.' },
]

function Escena({ n }: { n: string }) {
  if (n === '1') {
    const tres = publicados().slice(0, 3)
    return (
      <div className="flex h-full items-center justify-center gap-2">
        {tres.map((t, i) => (
          <div key={t.id} className={`relative w-[30%] ${i === 1 ? 'p1-elige z-10' : 'motion-safe:animate-float'}`} style={{ animationDelay: `${i * 0.9}s` }}>
            <Portada id={t.id} nombre={t.name} className="aspect-[4/5] w-full rounded-2xl shadow-soft" />
            {i === 1 && (
              <span className="p1-visto absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full text-white shadow-soft" style={{ background: 'var(--c)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12l4 4L19 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            )}
          </div>
        ))}
      </div>
    )
  }
  if (n === '2') {
    return (
      <div className="flex h-full flex-col justify-center gap-2 px-2">
        <div className="flex items-center justify-between text-xs font-semibold text-ink-500">
          <span>Pregunta 7 de 20</span>
          <span style={{ color: 'var(--c)' }}>a tu ritmo</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/80">
          <div className="p2-avance h-full origin-left rounded-full" style={{ background: 'var(--c)' }} />
        </div>
        {['Casi siempre', 'A veces', 'Casi nunca'].map((o, i) => (
          <div key={o} className="p2-opcion flex h-8 items-center gap-2 rounded-full bg-white/80 px-4 text-xs font-semibold text-ink-700" style={{ animationDelay: `${i * 2}s` }}>
            <span className="h-2 w-2 rounded-full bg-current opacity-40" />
            {o}
          </div>
        ))}
      </div>
    )
  }
  return (
    <div className="flex h-full items-center gap-6 px-2">
      <div className="relative h-24 w-24 shrink-0">
        <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
          <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,.8)" strokeWidth="8" />
          <circle className="p3-aro" cx="32" cy="32" r="26" fill="none" stroke="var(--c)" strokeWidth="8" strokeLinecap="round" strokeDasharray="163.4" />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-display text-2xl font-semibold" style={{ color: 'var(--c)' }}>87</span>
      </div>
      <div className="flex-1 space-y-2">
        {[92, 74, 58, 81].map((w, i) => (
          <div key={w} className="h-2 overflow-hidden rounded-full bg-white/80">
            <div className="p3-barra h-full origin-left rounded-full" style={{ width: `${w}%`, background: 'var(--c)', animationDelay: `${i * 0.15}s` }} />
          </div>
        ))}
        <p className="pt-2 text-xs font-semibold text-ink-500">Tu lectura, al terminar</p>
      </div>
    </div>
  )
}

export default function TresPasos() {
  return (
    <div aria-label="Cómo funciona, en tres pasos">
      {/* Barra que avanza: marca a qué paso le toca. */}
      <div aria-hidden="true" className="relative mx-auto hidden h-8 md:block">
        <div className="absolute inset-x-[16.66%] top-1/2 h-0.5 -translate-y-1/2 overflow-hidden rounded-full bg-black/[0.08]">
          <div className="pasos-riel h-full origin-left" style={{ background: `linear-gradient(90deg, ${PASOS[0].c}, ${PASOS[1].c}, ${PASOS[2].c})` }} />
        </div>
        {PASOS.map((s, i) => (
          <span
            key={s.n}
            className="pasos-nodo absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-white"
            style={{ left: `${16.66 + i * 33.33}%`, background: s.c, '--c': s.c, animationDelay: `${i * 3}s` } as CSSProperties}
          />
        ))}
      </div>
      <ol className="relative mt-8 grid gap-6 md:grid-cols-3">
        {PASOS.map((s, i) => (
          <li
            key={s.n}
            data-vida
            className="paso-tarjeta group relative overflow-hidden rounded-4xl bg-white/60 p-6 shadow-soft ring-1 ring-white/80 backdrop-blur-xl sm:p-8"
            style={{ '--c': s.c, '--d': `${i * 120}ms`, '--turno': `${i * 3}s` } as CSSProperties}
          >
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-30 blur-3xl motion-safe:animate-deriva" style={{ background: s.c }} />
            <div aria-hidden="true" className="relative h-48 rounded-3xl p-4" style={{ background: `color-mix(in srgb, ${s.c} 12%, white)` }}>
              <Escena n={s.n} />
            </div>
            <div className="relative mt-8 flex items-end gap-4">
              <span className="font-display text-8xl font-semibold leading-[0.8] tracking-tightest" style={{ color: s.c }}>{s.n}</span>
              <p className="pb-1 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: s.c }}>Paso {s.n}</p>
            </div>
            <h3 className="relative mt-6 text-2xl font-semibold">{s.title}</h3>
            <p className="relative mt-4 text-base leading-relaxed text-ink-500">{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
