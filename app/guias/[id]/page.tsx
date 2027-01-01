import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Portada from '@/components/Portada'
import MiniTest from '@/components/MiniTest'
import IrAMuestra from '@/components/IrAMuestra'
import { estaPublicado, getCatalogTest, publicados } from '@/lib/catalog'
import { GUIAS, guiaDe } from '@/lib/guias'
import { datosGuia } from '@/lib/guias-datos'
import { marcaDe } from '@/lib/marcas'

export const revalidate = 600
export function generateStaticParams() {
  return Object.keys(GUIAS).map((id) => ({ id }))
}

export async function generateMetadata(props: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await props.params
  const test = getCatalogTest(id)
  const d = datosGuia(id)
  if (!test || !d) return {}
  const title = `${test.name}: guía gratis y muestra de 5 preguntas — Hostify`
  return {
    title,
    description: d.guia.gancho,
    alternates: { canonical: `/guias/${id}` },
    openGraph: { type: 'article', locale: 'es_CO', siteName: 'Hostify Tests', images: ['/opengraph-image'], title, description: d.guia.gancho, url: `/guias/${id}` },
  }
}

export default async function GuiaPage(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params
  const test = getCatalogTest(id)
  const d = datosGuia(id)
  if (!test || !d || !estaPublicado(test)) notFound()
  const { guia, mini } = d
  const marca = marcaDe(test.id, test.name)
  const pdf = guiaDe(id)
  const taller = Boolean(test.taller)
  const otras = publicados().filter((t) => t.id !== id && guiaDe(t.id) && t.kicker === test.kicker).slice(0, 3)
  const mas = otras.length === 3 ? otras : publicados().filter((t) => t.id !== id && guiaDe(t.id)).slice(0, 3)

  return (
    <>
      <Header />
      <main className="flex-grow">
        {/* Imagen a pantalla completa con un panel de vidrio encima. */}
        <section className="relative overflow-hidden pb-16 text-white sm:pb-24" style={{ background: marca.profundo }}>
          <div className="relative">
            <Portada id={test.id} nombre={test.name} className="h-[48svh] min-h-[20rem] sm:hidden" escala={0.92} />
            <Portada id={test.id} nombre={test.name} className="hidden h-[60svh] min-h-[26rem] sm:block" escala={0.4} />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-48" style={{ background: `linear-gradient(to bottom, transparent, ${marca.profundo})` }} />
            <div className="container-x absolute inset-x-0 top-6">
              <Link href="/guias" className="inline-flex items-center gap-2 rounded-full bg-black/30 px-4 py-2 text-xs font-semibold text-white/85 ring-1 ring-white/15 backdrop-blur-md transition hover:text-white">
                <span aria-hidden="true">←</span> Todas las guías
              </Link>
            </div>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 h-[32rem] w-[64rem] -translate-x-1/2 rounded-full opacity-40 blur-[128px]" style={{ background: marca.fondo[1] }} />

          <div className="container-x relative -mt-28 animate-fade-up sm:-mt-32">
            <div className="grid items-center gap-8 rounded-[2rem] bg-white/[0.07] p-6 shadow-[0_32px_96px_-24px_rgba(0,0,0,.7)] ring-1 ring-white/15 backdrop-blur-2xl sm:p-10 lg:grid-cols-[1.5fr,1fr] lg:gap-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: marca.acento }}>Guía gratuita · {test.kicker}</p>
                <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tighter text-white sm:text-5xl">{guia.gancho}</h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
                  Haz un test gratis de 5 preguntas sobre «{test.name}» y lee la guía completa aquí mismo, sin salir de la página.
                </p>
              </div>
              <div className="rounded-3xl bg-white/[0.09] p-6 ring-1 ring-white/20 backdrop-blur-xl sm:p-8">
                <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.16em]" style={{ color: marca.profundo }}>
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand" /> Empieza aquí
                </p>
                <p className="mt-6 flex items-end gap-3">
                  <span className="font-display text-8xl font-semibold leading-[0.8] tracking-tightest text-white">5</span>
                  <span className="pb-1 text-base font-semibold leading-tight text-white/65">preguntas gratis<br />y ya sabes algo de ti</span>
                </p>
                <a href="#muestra" className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-white px-6 py-4 text-base font-semibold transition hover:-translate-y-0.5 hover:bg-white/90" style={{ color: marca.profundo }}>
                  Empezar el test gratis <span aria-hidden="true" className="motion-safe:animate-bounce">↓</span>
                </a>
                <p className="mt-4 text-center text-xs text-white/55">1 minuto · sin correo, sin registro, sin pagar.</p>
              </div>
            </div>
          </div>
        </section>

        {/* El camino en tres pasos */}
        <section className="pt-12 sm:pt-16">
          <div className="container-x">
            <ol className="grid gap-3 sm:grid-cols-3">
              {[
                { n: 1, t: 'Haz el test gratis', d: '5 preguntas · 1 minuto', h: '#muestra', activo: true },
                { n: 2, t: 'Lee la guía completa', d: 'Aquí mismo · 3 minutos', h: '#guia', activo: false },
                { n: 3, t: taller ? 'Vive el taller completo' : 'Ve por tu resultado completo', d: `${test.questions} ${taller ? 'momentos' : 'preguntas'} · ${test.duration}`, h: '#completo', activo: false },
              ].map((x) => (
                <li key={x.n}>
                  <a href={x.h} className={`group flex h-full items-center gap-4 rounded-3xl p-4 pr-6 transition hover:-translate-y-0.5 hover:shadow-lift ${x.activo ? 'bg-ink text-white shadow-lift' : 'bg-white/70 text-ink shadow-soft ring-1 ring-white backdrop-blur'}`}>
                    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-2xl font-semibold ${x.activo ? 'bg-brand text-white' : 'bg-ink-100 text-ink-500'}`}>{x.n}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-semibold leading-snug">{x.t}</span>
                      <span className={`block text-xs ${x.activo ? 'text-white/60' : 'text-ink-400'}`}>{x.d}</span>
                    </span>
                    <span aria-hidden="true" className={`transition-transform group-hover:translate-y-0.5 ${x.activo ? 'text-brand' : 'text-ink-300'}`}>↓</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* La muestra: cinco preguntas */}
        {mini && (
          <section id="muestra" className="scroll-mt-24 pb-16 pt-6 sm:pb-24">
            <div className="container-x">
              <p className="mb-4 flex items-center gap-3 text-base font-semibold text-ink">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">1</span>
                Empieza aquí: toca una respuesta
                <span aria-hidden="true" className="text-brand motion-safe:animate-bounce">↓</span>
              </p>
              <div className="relative overflow-hidden rounded-[2rem] p-6 shadow-lift sm:p-12" style={{ background: marca.profundo }}>
                <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full opacity-50 blur-[96px] motion-safe:animate-deriva" style={{ background: marca.fondo[1] }} />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full opacity-30 blur-[96px] motion-safe:animate-deriva-b" style={{ background: marca.acento }} />
                <div className="relative">
                  <MiniTest mini={mini} testId={test.id} total={test.questions} taller={taller} acento={marca.acento} />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* La guía completa, para leer aquí mismo */}
        <section id="guia" className="scroll-mt-24 pb-12">
          <div className="container-x">
            <div data-vida className="flex flex-wrap items-end justify-between gap-6 border-t border-black/10 pt-12">
              <div>
                <p className="flex items-center gap-3 text-base font-semibold text-ink">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">2</span>
                  La guía completa
                </p>
                <h2 className="mt-4 max-w-2xl text-4xl font-semibold leading-[1.05] tracking-tighter text-ink sm:text-6xl">Todo lo que necesitas entender, aquí mismo.</h2>
              </div>
              <p className="flex items-end gap-3">
                <span className="text-gradient font-display text-7xl font-semibold leading-[0.8] tracking-tightest">6</span>
                <span className="pb-1 text-base font-semibold leading-tight text-ink-500">partes<br />3 minutos de lectura</span>
              </p>
            </div>
            <nav aria-label="Partes de la guía" className="mt-8 flex flex-wrap gap-2">
              {[['Qué es', '#que-es'], ['Por qué importa', '#que-es'], [taller ? 'Los momentos' : 'Lo que mide', '#mide'], ['Señales', '#senales'], ['Mito y realidad', '#senales'], ['Ejercicio de 5 minutos', '#ejercicio']].map(([t, h], i) => (
                <a key={t} href={h} className="rounded-full bg-white/70 px-4 py-2 text-xs font-semibold text-ink-700 shadow-soft ring-1 ring-white backdrop-blur transition hover:-translate-y-0.5 hover:text-brand-deep">
                  <span className="mr-2 text-brand">{i + 1}</span>{t}
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* Lo esencial */}
        <section id="que-es" className="scroll-mt-24 pb-16 sm:pb-20">
          <div className="container-x">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
              <div data-vida>
                <p className="eyebrow">Qué es</p>
                <p className="mt-4 text-xl leading-relaxed text-ink-700">{guia.que_es}</p>
              </div>
              <div data-vida>
                <p className="eyebrow">Por qué importa</p>
                <p className="mt-4 text-xl leading-relaxed text-ink-700">{guia.por_que}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="mide" className="scroll-mt-24 pb-16 sm:pb-24">
          <div className="container-x">
            <div className="flex items-end gap-4" data-vida>
              <span className="text-gradient font-display text-8xl font-semibold leading-[0.8] tracking-tightest sm:text-9xl">{guia.dimensiones.length}</span>
              <h2 className="pb-1 text-2xl font-semibold leading-tight tracking-tighter text-ink sm:text-3xl">{guia.etiqueta_dimensiones ?? (taller ? 'momentos del taller' : 'cosas que mide')}</h2>
            </div>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {guia.dimensiones.map((x, i) => (
                <li key={x.n} data-vida className="rounded-3xl border border-white bg-white/70 p-6 shadow-soft backdrop-blur">
                  <span className="text-xs font-bold tracking-[0.18em] text-brand">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-2 text-xl font-semibold leading-snug text-ink">{x.n}</h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-500">{x.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Señales, mito y ejercicio */}
        <section id="senales" className="scroll-mt-24 pb-16 sm:pb-24">
          <div className="container-x grid gap-8 lg:grid-cols-[1.2fr,1fr] lg:gap-16">
            <div data-vida>
              <p className="eyebrow">Reconócete</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tighter text-ink sm:text-5xl">Señales de que este tema es para ti</h2>
              <ul className="mt-8 space-y-3">
                {guia.senales.map((s) => (
                  <li key={s} className="flex gap-4 rounded-2xl border border-white bg-white/70 px-6 py-4 text-base leading-relaxed text-ink-700 shadow-soft backdrop-blur">
                    <span aria-hidden="true" className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">✓</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4" data-vida>
              <div className="rounded-3xl bg-ink-100 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">El mito</p>
                <p className="mt-2 text-xl font-semibold leading-snug text-ink-400 line-through decoration-ink-300">{guia.mito}</p>
              </div>
              <div className="rounded-3xl bg-brand-soft p-6 ring-1 ring-brand/20">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">La realidad</p>
                <p className="mt-2 text-xl font-semibold leading-snug text-ink">{guia.realidad}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="ejercicio" className="scroll-mt-24 pb-16 sm:pb-24">
          <div className="container-x">
            <div data-vida className="relative overflow-hidden rounded-[2rem] border border-white bg-white/70 p-6 shadow-soft backdrop-blur sm:p-12">
              <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl" />
              <div className="relative">
                <p className="eyebrow">Pruébalo hoy · 5 minutos</p>
                <h2 className="mt-4 text-3xl italic leading-tight text-brand-deep sm:text-5xl" style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}>{guia.ejercicio.titulo}</h2>
                <ol className="mt-8 grid gap-8 md:grid-cols-3">
                  {guia.ejercicio.pasos.map((x, i) => (
                    <li key={i}>
                      <span className="font-display text-6xl font-semibold leading-none tracking-tightest text-brand">{i + 1}</span>
                      <p className="mt-4 text-base leading-relaxed text-ink-700">{x}</p>
                    </li>
                  ))}
                </ol>
                <p className="mt-8 border-l-2 border-brand/30 pl-4 text-xs leading-relaxed text-ink-400">{guia.base}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Siguiente paso */}
        <section id="completo" className="scroll-mt-24 pb-16 sm:pb-24">
          <div className="container-x">
            <div className="relative overflow-hidden rounded-[2rem] bg-ink-900 p-6 text-white shadow-lift sm:p-12">
              <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand/40 blur-[96px]" />
              <div className="relative grid items-center gap-8 lg:grid-cols-[1.5fr,1fr]">
                <div>
                  <p className="flex items-center gap-3 text-base font-semibold text-white"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">3</span>El siguiente paso</p>
                  <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tighter text-white sm:text-5xl">
                    {taller ? 'Ahora imagina vivirlo completo, con los tuyos.' : 'Ahora imagina ver tu propio resultado, a detalle.'}
                  </h2>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{guia.con_el_test}</p>
                </div>
                <div className="flex flex-col gap-3">
                  <Link href={`/tests/${test.id}`} className="btn-primary justify-center px-8 py-4 text-base">
                    {taller ? 'Empezar el taller' : 'Hacer el test'} · {test.duration}
                  </Link>
                  {mini && (
                    <a href="#muestra" className="inline-flex items-center justify-center rounded-full px-8 py-4 text-base font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/10">
                      Repetir el test gratis
                    </a>
                  )}
                  {pdf && (
                    <a href={pdf} target="_blank" rel="noopener" className="text-center text-xs font-semibold text-white/55 underline-offset-4 hover:text-white hover:underline">
                      Guardar esta guía en PDF (se abre en otra pestaña)
                    </a>
                  )}
                </div>
              </div>
            </div>

            <h2 className="mt-16 text-2xl font-semibold tracking-tighter text-ink sm:text-3xl">Sigue con otra guía</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {mas.map((t) => (
                <Link key={t.id} href={`/guias/${t.id}`} className="group overflow-hidden rounded-3xl bg-white/70 shadow-soft ring-1 ring-black/[0.05] transition hover:-translate-y-1 hover:shadow-lift">
                  <Portada id={t.id} nombre={t.name} className="aspect-[16/9]" />
                  <p className="p-6 text-base font-semibold leading-snug text-ink">{GUIAS[t.id]}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      {mini && <IrAMuestra color={marca.profundo} />}
      <Footer />
    </>
  )
}
