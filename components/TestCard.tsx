import Link from 'next/link'
import { esNuevo, estaPublicado, fechaLarga, type CatalogTest } from '@/lib/catalog'
import { formatPrecio, getTestPrice } from '@/lib/pricing'
import { tonoDe } from '@/lib/tonos'
import Portada from './Portada'

/** Tarjeta del catálogo: la portada del test arriba, como la carátula de un
 *  programa, y debajo el nombre, la descripción y el precio, sin caja. */
export default function TestCard({ test }: { test: CatalogTest; featured?: boolean }) {
  const proximo = !estaPublicado(test)
  const nuevo = esNuevo(test)
  const tono = tonoDe(test.id)
  return (
    <Link
      href={`/tests/${test.id}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-4xl shadow-soft ring-1 ring-black/[0.05] transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-lift"
      style={{ background: tono.suave }}
    >
      {/* La portada llena la tarjeta de borde a borde. */}
      <div className="relative">
        <Portada id={test.id} nombre={test.name} className="aspect-[16/11] transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        {(proximo || nuevo) && (
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-soft" style={{ color: tono.texto }}>
            {proximo ? `Llega el ${fechaLarga(test)}` : 'Nuevo'}
          </span>
        )}
        <span className="absolute right-4 top-4 rounded-full bg-black/45 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {test.duration}
        </span>
      </div>
      {/* Luz ambiental del color de su familia. */}
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full opacity-40 blur-3xl" style={{ background: tono.c }} />

      {/* Vidrio claro que flota sobre la portada. */}
      <div className="relative mx-2 -mt-8 mb-2 flex flex-1 flex-col rounded-3xl bg-white/75 p-6 ring-1 ring-white/80 backdrop-blur-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: tono.texto }}>
          {test.kicker}
        </p>
        <h3 className="mt-2 text-xl font-semibold leading-snug">{test.name}</h3>
        <p className="mt-2 line-clamp-2 text-base leading-relaxed text-ink-500">{test.description}</p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <span>
            <span className="block font-display text-3xl font-semibold leading-none tracking-tight text-ink">{formatPrecio(getTestPrice(test.credits))}</span>
            <span className="mt-2 block text-xs text-ink-400">
              {test.questions} {test.taller ? 'momentos' : 'preguntas'}
              {test.people > 1 && ' · para los dos'}
              {test.grupo && ' · para todo el grupo'}
            </span>
          </span>
          <span className="text-base font-semibold transition-transform duration-300 group-hover:translate-x-1" style={{ color: tono.texto }} aria-hidden="true">
            Ver →
          </span>
        </div>
      </div>
    </Link>
  )
}
