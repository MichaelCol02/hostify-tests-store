import Link from 'next/link'
import Portada from './Portada'
import { formatPrecio, getTestPrice, MONEDA } from '@/lib/pricing'
import { marcaDe } from '@/lib/marcas'
import { temporadaActiva } from '@/lib/temporada'

/** La zona de temporada: aparece sola entre las fechas de lib/temporada.ts y
 *  se va sola al terminar. Fuera de temporada no ocupa espacio. */
export default function Temporada() {
  const activa = temporadaActiva()
  if (!activa) return null
  const { temporada: t, test } = activa
  const marca = marcaDe(test.id, test.name)
  return (
    <section className="relative overflow-hidden py-16 text-white sm:py-24" style={{ background: marca.profundo }}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[32rem] w-[40rem] rounded-full opacity-30 blur-[120px]"
        style={{ background: marca.fondo[1] }}
      />
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.15fr,1fr] lg:gap-16">
        <Link
          href={`/tests/${test.id}`}
          className="group block overflow-hidden rounded-[1.75rem] shadow-[0_30px_80px_-20px_rgba(0,0,0,.6)] ring-1 ring-white/10"
        >
          <Portada id={test.id} nombre={test.name} className="aspect-[4/3] transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:aspect-[16/10]" escala={0.74} />
        </Link>

        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ring-1 ring-white/10" style={{ color: marca.acento }}>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: marca.acento }} />
            {t.etiqueta}
          </p>
          <h2 className="mt-5 text-4xl font-semibold leading-[1.05] text-white sm:text-5xl">{t.titulo}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">{t.texto}</p>
          <ul className="mt-6 space-y-2.5 text-white/85">
            {t.puntos.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full" style={{ background: marca.acento }} />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href={`/tests/${test.id}`}
              className="inline-flex rounded-full bg-white px-7 py-3.5 font-semibold transition hover:bg-white/90"
              style={{ color: marca.profundo }}
            >
              {t.boton} →
            </Link>
            <p className="text-sm text-white/60">
              <span className="text-base font-semibold text-white">{formatPrecio(getTestPrice(test.credits))}</span> {MONEDA}
              {test.people > 1 && ' · incluye a los dos'}
            </p>
          </div>
          <p className="mt-5 text-xs text-white/40">{t.cierre}</p>
        </div>
      </div>
    </section>
  )
}
