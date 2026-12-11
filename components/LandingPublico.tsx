import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import TestCard from '@/components/TestCard'
import PricingCards from '@/components/PricingCards'
import Trayectoria from '@/components/Trayectoria'
import { publicados } from '@/lib/catalog'
import { CONTEXTUAL_PACKS, CREDIT_PACKS, PASARELA, type PackId } from '@/lib/pricing'
import { whatsappLink } from '@/lib/contact'
import type { Publico } from '@/lib/publicos'

/** Página de entrada para un público (pareja, familia, profesionales). Cada reel
 *  y cada anuncio lleva aquí, no a la portada: la persona ve solo lo que le sirve. */
export default function LandingPublico({ p }: { p: Publico }) {
  const disponibles = publicados()
  const tests = p.tests.map((id) => disponibles.find((t) => t.id === id)).filter((t) => t !== undefined)
  // En pareja va el paquete para dos en lugar del individual: cuatro tarjetas no caben bien.
  const packs = p.paquetes === 'pareja' ? [...CONTEXTUAL_PACKS.filter((k) => k.id === 'pareja'), ...CREDIT_PACKS.filter((k) => k.id !== 'single')] : CREDIT_PACKS
  const destacado: PackId = p.paquetes === 'pareja' ? 'pareja' : p.paquetes === 'familia' ? 'trio' : 'team'

  return (
    <>
      <Header tone="dark" />
      <main className="flex-grow">
        {/* Portada */}
        <section className="relative overflow-hidden bg-ink-900 pb-20 pt-16 text-white sm:pb-28 sm:pt-24">
          <div aria-hidden="true" className="bg-grid mask-fade-b pointer-events-none absolute inset-0" />
          <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[70%] -translate-x-1/2 rounded-full opacity-40 blur-[120px]" style={{ background: p.color }} />
          <div className="container-x relative text-center">
            <p className="inline-flex animate-fade-up items-center gap-2 rounded-full bg-white/[0.07] px-4 py-1.5 text-sm font-semibold ring-1 ring-white/10" style={{ color: p.colorClaro }}>
              {p.etiqueta}
            </p>
            <h1 className="delay-1 mx-auto mt-6 max-w-4xl animate-fade-up text-[2.6rem] font-semibold leading-[1.04] tracking-tightest text-white sm:text-7xl">
              {p.titular} <span style={{ color: p.colorClaro }}>{p.resaltado}</span>
            </h1>
            <p className="delay-2 mx-auto mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-white/65 sm:text-xl">{p.subtitulo}</p>
            <div className="delay-3 mt-10 flex animate-fade-up flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="#tests" className="btn-primary px-7 py-3.5 text-base">{p.botonPrincipal}</Link>
              <a href={whatsappLink(p.mensajeWhatsApp)} target="_blank" rel="noopener noreferrer" className="btn-ghost-dark px-7 py-3.5 text-base">
                {p.botonSecundario}
              </a>
            </div>
            <ul className="delay-4 mt-8 flex animate-fade-up flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/50">
              {p.garantias.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-1 w-1 rounded-full" style={{ background: p.color }} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Lo que duele */}
        <section className="bg-white py-20 sm:py-24">
          <div className="container-x">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">{p.dolorEtiqueta}</p>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.08] sm:text-5xl">{p.dolorTitulo}</h2>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {p.dolores.map((d) => (
                <div key={d.t} className="rounded-3xl p-7 ring-1 ring-black/[0.06]" style={{ background: p.suave }}>
                  <p className="text-xl font-semibold leading-snug">«{d.t}»</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{d.r}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Los tests */}
        <section id="tests" className="scroll-mt-20 py-20 sm:py-28">
          <div className="container-x">
            <div className="max-w-2xl">
              <p className="eyebrow">{p.testsEtiqueta}</p>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.08] sm:text-5xl">{p.testsTitulo}</h2>
              <p className="mt-4 text-lg text-ink-500">{p.testsTexto}</p>
            </div>
            <div className="mt-12 grid gap-x-5 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {tests.map((t) => (
                <TestCard key={t.id} test={t} />
              ))}
            </div>
          </div>
        </section>

        {p.volumen && (
          <section className="bg-white py-20 sm:py-24">
            <div className="container-x">
              <div className="mx-auto max-w-2xl text-center">
                <p className="eyebrow">Precios por volumen</p>
                <h2 className="mt-4 text-3xl font-semibold leading-[1.08] sm:text-5xl">Entre más personas, menos por cada una.</h2>
                <p className="mt-4 text-lg text-ink-500">Para procesos de coaching, equipos completos o programas de la empresa. Te armamos el paquete a tu medida.</p>
              </div>
              <div className="mt-12 grid gap-5 md:grid-cols-3">
                {p.volumen.map((v) => (
                  <div key={v.cuantos} className="flex flex-col rounded-3xl bg-white p-7 shadow-soft ring-1 ring-black/[0.06]">
                    <p className="font-display text-6xl font-semibold tracking-tightest" style={{ color: p.color }}>{v.cuantos}</p>
                    <p className="mt-1 text-sm font-semibold uppercase tracking-[0.16em] text-ink-400">tests</p>
                    <p className="mt-4 text-[15px] leading-relaxed text-ink-500">{v.para}</p>
                    <a
                      href={whatsappLink(`Hola, quiero cotizar ${v.cuantos} tests de Hostify para ${v.whatsapp}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-dark mt-6 py-3"
                    >
                      Cotizar {v.cuantos} tests
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Quién está detrás */}
        <Trayectoria logos={p.logos} />

        {/* Precios */}
        <section id="precios" className="scroll-mt-20 py-20 sm:py-28">
          <div className="container-x">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Precios</p>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.08] sm:text-5xl">{p.preciosTitulo}</h2>
              <p className="mt-4 text-lg text-ink-500">Pagas una sola vez, sin suscripción. Tus créditos no vencen. Pago seguro con {PASARELA}.</p>
            </div>
            <div className="mt-14">
              <PricingCards packs={packs} highlightId={destacado} returnTo={`/${p.id}`} />
            </div>
          </div>
        </section>

        {/* Preguntas */}
        <section className="bg-white py-20 sm:py-24">
          <div className="container-x grid gap-12 lg:grid-cols-[1fr,1.4fr]">
            <div>
              <p className="eyebrow">Preguntas</p>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.08] sm:text-5xl">Lo que suelen preguntarnos.</h2>
            </div>
            <div className="divide-y divide-black/[0.07]">
              {p.preguntas.map((f) => (
                <details key={f.q} className="group py-6 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
                    {f.q}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink-100 text-ink transition group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-500">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Cierre */}
        <section className="px-5 py-20 sm:px-8">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-ink-900 px-6 py-16 text-center text-white sm:py-20">
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[60%] -translate-x-1/2 rounded-full opacity-40 blur-[110px]" style={{ background: p.color }} />
            <h2 className="relative mx-auto max-w-3xl text-3xl font-semibold leading-[1.08] text-white sm:text-5xl">{p.cierre}</h2>
            <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="#tests" className="inline-flex rounded-full bg-white px-8 py-4 text-base font-semibold text-ink transition hover:bg-white/90">{p.botonPrincipal}</Link>
              <a href={whatsappLink(p.mensajeWhatsApp)} target="_blank" rel="noopener noreferrer" className="btn-ghost-dark px-8 py-4 text-base">
                {p.botonSecundario}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
