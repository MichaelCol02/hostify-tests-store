'use client'

import { useCheckout } from '@/lib/hooks'
import { formatPrecio, MONEDA } from '@/lib/pricing'
import { esNuevo } from '@/lib/catalog'
import { FIN_PASE, PASE, nuevosDelPase, paseActivo, precioPase, testsDelPase, valorNormalPase } from '@/lib/pase'
import Portada from './Portada'

/** La oferta del pase total: todos los tests en un solo pago, con un código por
 *  test para usar o regalar. Desaparece sola cuando termina la campaña. */
export default function PaseTotal() {
  const { checkout, pending, error } = useCheckout()
  if (!paseActivo()) return null

  const tests = testsDelPase()
  const nuevos = nuevosDelPase()
  const hoy = tests.length - nuevos.length
  const normal = valorNormalPase()
  const precio = precioPase()
  const ahorro = Math.round((1 - precio / normal) * 100)
  const recientes = tests.filter((t) => esNuevo(t)).length
  const pareja = tests.filter((t) => t.people > 1).length
  const cierre = new Date(FIN_PASE).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', timeZone: 'America/Bogota' })

  return (
    <div id="pase" className="relative scroll-mt-24 overflow-hidden rounded-[2.5rem] bg-ink-900 text-white shadow-lift">
      {/* Mosaico de portadas al fondo: todo lo que entra en el pase. */}
      <div aria-hidden="true" className="absolute inset-0 grid grid-cols-3 gap-2 p-2 opacity-25 sm:grid-cols-5 lg:grid-cols-7">
        {[...tests, ...tests].slice(0, 21).map((t, i) => (
          <Portada key={t.id + i} id={t.id} nombre={t.name} className="aspect-[16/10] rounded-xl" />
        ))}
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/90 to-ink-900" />

      <div className="relative grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-[1.3fr,1fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-brand to-brand-deep px-3 py-1 text-xs font-bold uppercase tracking-wider">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
            Black Friday extendido · hasta el {cierre}
          </p>
          <h2 className="mt-5 text-4xl font-semibold leading-[1.05] text-white sm:text-5xl">
            {nuevos.length ? 'Todos los tests. Hoy y en 2027.' : `Los ${tests.length} tests.`}
            <br />
            <span className="text-gradient">Un solo pago.</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg text-white/65">
            {nuevos.length
              ? `Recibes ${tests.length} códigos: uno por cada uno de los ${hoy} tests de hoy y de los ${nuevos.length} nuevos que salen en 2027.`
              : `Recibes ${tests.length} códigos, uno por cada test${recientes ? `, incluidos los ${recientes} recién lanzados` : ''}.`}{' '}
            Hazlos tú o regálalos a tu pareja, tus hijos o tus amigos: cada código abre su test.
          </p>
          <ul className="mt-7 grid gap-3 text-[15px] text-white/80 sm:grid-cols-2">
            {[
              nuevos.length ? `${hoy} tests de hoy + ${nuevos.length} nuevos de 2027` : `${tests.length} tests, uno por código`,
              pareja ? `Los ${pareja} de pareja valen por los dos` : 'Cada código abre un test completo',
              'Úsalos tú o regálalos',
              `Duran ${PASE.meses} meses`,
            ].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/20 text-brand">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                    <path d="M2 5.2 4.1 7.3 8 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[1.75rem] bg-white/[0.06] p-7 text-center ring-1 ring-white/15 backdrop-blur sm:p-8">
          <p className="text-sm text-white/55">Pase total</p>
          <p className="mt-2 font-display text-6xl font-semibold leading-none tracking-tightest sm:text-7xl">{formatPrecio(precio)}</p>
          <p className="mt-2 text-sm text-white/50">
            {MONEDA} · pago único · <span className="line-through">{formatPrecio(normal)}</span>{' '}
            <span className="font-semibold text-brand">−{ahorro}%</span>
          </p>
          <button
            type="button"
            onClick={() => checkout(PASE.id, '/dashboard')}
            disabled={pending !== null}
            className="btn-primary mt-7 w-full py-4 text-base"
          >
            {pending === PASE.id ? 'Abriendo pago seguro…' : 'Quiero el pase total'}
          </button>
          <p className="mt-3 text-xs text-white/45">
            Por separado costarían {formatPrecio(normal)}. Los códigos llegan apenas pagas; los de tests nuevos se usan desde el día en que salen.
          </p>
          {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
        </div>
      </div>
    </div>
  )
}
