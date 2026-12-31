import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Portada from '@/components/Portada'
import MiniTest from '@/components/MiniTest'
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
    openGraph: { type: 'article', locale: 'es_CO', siteName: 'Hostify Tests', title, description: d.guia.gancho, url: `/guias/${id}` },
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
                  Lo esencial de «{test.name}» en tres minutos de lectura{mini ? ', y una muestra de 5 preguntas para que te veas ahí.' : '.'}
                </p>
              </div>
              <div className="rounded-3xl bg-white/[0.09] p-6 ring-1 ring-white/20 backdrop-blur-xl sm:p-8">
                <p className="flex items-end gap-3">
                  <span className="font-display text-8xl font-semibold leading-[0.8] tracking-tightest text-white">{mini ? 5 : 2}</span>
                  <span className="pb-1 text-base font-semibold leading-tight text-white/65">
                    {mini ? <>preguntas<br />y ya sabes algo de ti</> : <>páginas<br />en PDF</>}
                  </span>
                </p>
                <a href={mini ? '#muestra' : (pdf ?? '#')} className="mt-8 flex w-full items-center justify-center rounded-full bg-white px-6 py-4 text-base font-semibold transition hover:bg-white/90" style={{ color: marca.profundo }}>
                  {mini ? 'Probar la muestra gratis' : 'Descargar la guía'}
                </a>
                <p className="mt-4 text-center text-xs text-white/55">Sin correo, sin registro, sin pagar.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Lo esencial */}
        <section className="py-16 sm:py-20">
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

        {/* La muestra: cinco preguntas */}
        {mini && (
          <section id="muestra" className="scroll-mt-24 pb-16 sm:pb-24">
            <div className="container-x">
              <div className="relative overflow-hidden rounded-[2rem] p-6 shadow-lift sm:p-12" style={{ background: marca.profundo }}>
                <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full opacity-50 blur-[96px] motion-safe:animate-deriva" style={{ background: marca.fondo[1] }} />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full opacity-30 blur-[96px] motion-safe:animate-deriva-b" style={{ background: marca.acento }} />
                <div className="relative">
                  <MiniTest mini={mini} testId={test.id} total={test.questions} taller={taller} pdf={pdf} acento={marca.acento} />
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="pb-16 sm:pb-24">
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
        <section className="pb-16 sm:pb-24">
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

        <section className="pb-16 sm:pb-24">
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
        <section className="pb-16 sm:pb-24">
          <div className="container-x">
            <div className="relative overflow-hidden rounded-[2rem] bg-ink-900 p-6 text-white shadow-lift sm:p-12">
              <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand/40 blur-[96px]" />
              <div className="relative grid items-center gap-8 lg:grid-cols-[1.5fr,1fr]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">El siguiente paso</p>
                  <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tighter text-white sm:text-5xl">
                    {taller ? 'Ahora imagina vivirlo completo, con los tuyos.' : 'Ahora imagina ver tu propio resultado, a detalle.'}
                  </h2>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{guia.con_el_test}</p>
                </div>
                <div className="flex flex-col gap-3">
                  <Link href={`/tests/${test.id}`} className="btn-primary justify-center px-8 py-4 text-base">
                    {taller ? 'Empezar el taller' : 'Hacer el test'} · {test.duration}
                  </Link>
                  {pdf && (
                    <a href={pdf} download className="inline-flex items-center justify-center rounded-full px-8 py-4 text-base font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/10">
                      Descargar esta guía en PDF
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
      <Footer />
    </>
  )
}
