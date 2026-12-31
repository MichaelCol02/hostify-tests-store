import Link from 'next/link'
import Portada from './Portada'
import { formatPrecio, getTestPrice, MONEDA } from '@/lib/pricing'
import { marcaDe } from '@/lib/marcas'
import { temporadaActiva } from '@/lib/temporada'

/** La zona de temporada: aparece sola entre las fechas de lib/temporada.ts y
 *  se va sola al terminar. Fuera de temporada no ocupa espacio. Con dos
 *  productos, cada uno ocupa la mitad, con su propio color. */
export default function Temporada() {
  const activa = temporadaActiva()
  if (!activa) return null
  const { temporada: t, destacados } = activa
  const dos = destacados.length > 1
  return (
    <section id="temporada" className="relative scroll-mt-16 overflow-hidden bg-ink-900 py-16 text-white sm:py-24">
      {destacados.map((d, i) => (
        <div
          key={d.testId}
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 h-[32rem] w-[40rem] rounded-full opacity-30 blur-[128px] ${i ? '-right-40' : '-left-40'}`}
          style={{ background: marcaDe(d.test.id, d.test.name).fondo[1] }}
        />
      ))}
      <div className="container-x relative">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white/80 ring-1 ring-white/10">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-500" />
            {t.etiqueta}
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.05] text-white sm:text-5xl">{t.titulo}</h2>
        </div>

        <div className={`mt-8 grid gap-6 ${dos ? 'lg:grid-cols-2' : ''}`}>
          {destacados.map((d) => {
            const marca = marcaDe(d.test.id, d.test.name)
            return (
              <article
                key={d.testId}
                className="group relative flex flex-col overflow-hidden rounded-[2rem] ring-1 ring-white/15"
                style={{ background: marca.profundo }}
              >
                <Link href={`/tests/${d.test.id}`} className="block overflow-hidden" aria-label={d.test.name}>
                  <Portada
                    id={d.test.id}
                    nombre={d.test.name}
                    className="aspect-[16/10] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    escala={dos ? 0.62 : 0.74}
                  />
                </Link>
                <div className="relative -mt-8 flex flex-1 flex-col p-2">
                  <div className="flex flex-1 flex-col rounded-3xl bg-white/[0.07] p-6 ring-1 ring-white/15 backdrop-blur-2xl sm:p-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: marca.acento }}>
                      {d.para}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold leading-tight text-white">{d.titulo}</h3>
                    <p className="mt-2 text-base leading-relaxed text-white/70">{d.texto}</p>
                    <ul className="mt-4 space-y-2 text-base text-white/85">
                      {d.puntos.map((p) => (
                        <li key={p} className="flex items-start gap-3">
                          <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full" style={{ background: marca.acento }} />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-6">
                      <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl bg-white/[0.09] p-4 ring-1 ring-white/20">
                        <p>
                          <span className="block font-display text-4xl font-semibold leading-none tracking-tight text-white">
                            {formatPrecio(getTestPrice(d.test.credits))}
                          </span>
                          <span className="mt-2 block text-xs text-white/60">
                            {MONEDA}
                            {d.test.people > 1 && ' · incluye a los dos'}
                            {d.test.grupo && ' · un pago para todo el grupo'}
                          </span>
                        </p>
                        <Link
                          href={`/tests/${d.test.id}`}
                          className="inline-flex rounded-full bg-white px-6 py-3 text-base font-semibold transition hover:bg-white/90"
                          style={{ color: marca.profundo }}
                        >
                          {d.boton} →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
        <p className="mt-6 text-xs text-white/40">{t.cierre}</p>
      </div>
    </section>
  )
}
