'use client'

import { useEffect, useState } from 'react'
import { useCheckout } from '@/lib/hooks'
import { formatPrecio } from '@/lib/pricing'
import { FIN_PASE, PASE, paseActivo, precioPase, testsDelPase, valorNormalPase } from '@/lib/pase'
import Portada from './Portada'

/** El gran anuncio del pase total, arriba de la portada, con cuenta regresiva.
 *  Desaparece solo cuando termina la campaña. */
export default function BannerBlackFriday() {
  const { checkout, pending, error } = useCheckout()
  const [falta, setFalta] = useState<number | null>(null)

  useEffect(() => {
    const tic = () => setFalta(Math.max(0, FIN_PASE - Date.now()))
    tic()
    const id = setInterval(tic, 1000)
    return () => clearInterval(id)
  }, [])

  if (!paseActivo() || falta === 0) return null

  const tests = testsDelPase()
  const normal = valorNormalPase()
  const precio = precioPase()
  const ahorro = Math.round((1 - precio / normal) * 100)
  const t = falta ?? 0
  // Hasta el día anterior al cierre dice «extendido hasta el sábado»; el último día, «último día».
  const cierre = new Date(FIN_PASE).toLocaleDateString('es-CO', { weekday: 'long', timeZone: 'America/Bogota' })
  const aviso = falta !== null && falta < 86400000 ? 'Último día' : `Extendido hasta el ${cierre}`
  const partes = [
    { n: Math.floor(t / 86400000), l: 'días' },
    { n: Math.floor((t % 86400000) / 3600000), l: 'horas' },
    { n: Math.floor((t % 3600000) / 60000), l: 'min' },
    { n: Math.floor((t % 60000) / 1000), l: 'seg' },
  ]

  return (
    <section className="relative overflow-hidden bg-[#07070A] text-white">
      {/* Resplandores de los colores de las familias de tests. */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-[#E5466F] opacity-30 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 h-[30rem] w-[30rem] rounded-full bg-[#7357F6] opacity-30 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-[-12rem] left-1/3 h-[24rem] w-[34rem] rounded-full bg-brand opacity-25 blur-[120px]" />

      <div className="container-x relative pb-10 pt-12 text-center sm:pt-16">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] ring-1 ring-white/15">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand" />
          {aviso}
        </p>
        <h2 className="mx-auto mt-5 max-w-5xl text-white" style={{ fontFamily: 'var(--font-anton), Impact, sans-serif' }}>
          <span className="block text-6xl leading-[0.95] tracking-wide sm:text-8xl lg:text-[8.5rem]">BLACK FRIDAY</span>
          <span className="mt-3 block text-2xl font-normal tracking-wide text-white/85 sm:text-4xl">
            LOS {tests.length} TESTS POR <span className="text-brand">{formatPrecio(precio)}</span>
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-white/60 sm:text-lg">
          Un pago y un código por cada test, para ti o para regalar. Por separado valen{' '}
          <span className="line-through">{formatPrecio(normal)}</span>: ahorras {ahorro}%.
        </p>

        {/* Cuenta regresiva. Antes de montar muestra guiones para no parpadear. */}
        <div className="mt-8 flex justify-center gap-2.5 sm:gap-4" aria-label="Tiempo que queda de la oferta">
          {partes.map((p) => (
            <div key={p.l} className="w-16 rounded-2xl bg-white/[0.07] py-3 ring-1 ring-white/10 backdrop-blur sm:w-20">
              <p className="font-display text-3xl font-semibold tabular-nums sm:text-4xl">{falta === null ? '–' : String(p.n).padStart(2, '0')}</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-wider text-white/50">{p.l}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => checkout(PASE.id, '/dashboard')}
            disabled={pending !== null}
            className="btn-primary px-8 py-4 text-base"
          >
            {pending === PASE.id ? 'Abriendo pago seguro…' : `Quiero los ${tests.length} tests`}
          </button>
          <a href="#pase" className="btn-ghost-dark px-7 py-4 text-base">
            Ver qué incluye
          </a>
        </div>
        {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
      </div>

      {/* Cinta con las portadas de todo lo que entra. */}
      <div aria-hidden="true" className="relative overflow-hidden pb-10 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex w-max gap-3 motion-safe:animate-marquee">
          {[...tests, ...tests].map((x, i) => (
            <Portada key={x.id + i} id={x.id} nombre={x.name} className="aspect-[16/10] w-40 shrink-0 rounded-xl sm:w-48" />
          ))}
        </div>
      </div>
    </section>
  )
}
