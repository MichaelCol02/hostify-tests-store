import Image from 'next/image'
import { muestrasDe } from '@/lib/muestras'

/** «Así se ve tu informe»: tres imágenes reales del resultado, antes de pagar.
 *  Es lo que más tranquiliza a quien duda: ver qué se lleva. */
export default function MuestraInforme({ id, aLaVenta }: { id: string; aLaVenta: boolean }) {
  const muestras = muestrasDe(id)
  if (!muestras.length) return null
  const vertical = !muestras[0].src.includes('/eneagrama/')
  return (
    <section className="pb-16 pt-4">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="eyebrow">Así se ve tu informe</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">Esto es lo que recibes al terminar.</h2>
            <p className="mt-3 text-ink-500">Imágenes reales del resultado, con un perfil de ejemplo. El tuyo sale con tus respuestas y tu nombre.</p>
          </div>
          {aLaVenta && (
            <a href="#empezar" className="text-sm font-semibold text-brand-deep hover:underline">
              Quiero el mío →
            </a>
          )}
        </div>
        <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0">
          {muestras.map((m, i) => (
            <figure key={m.src} className="w-[78%] shrink-0 snap-center sm:w-auto">
              <div className={`relative overflow-hidden rounded-3xl bg-ink-100 shadow-soft ring-1 ring-black/[0.06] ${vertical ? 'aspect-[3/4]' : 'aspect-[800/550]'}`}>
                <Image src={m.src} alt={m.alt} fill sizes="(min-width: 640px) 33vw, 78vw" className="object-cover object-top" priority={i === 0} />
              </div>
              <figcaption className="mt-3 flex items-center gap-2 text-sm font-medium text-ink-700">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand-deep">{i + 1}</span>
                {m.pie}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
