import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { publicados } from '@/lib/catalog'
import Portada from '@/components/Portada'
import { GUIAS, guiaDe } from '@/lib/guias'

export const metadata: Metadata = {
  title: 'Guías gratuitas — Hostify',
  description: 'Una guía gratis por cada test: lo esencial del tema, una muestra de 5 preguntas con tu resultado rápido y un PDF de dos páginas.',
}

export default function GuiasPage() {
  const lista = publicados().filter((t) => guiaDe(t.id))
  return (
    <>
      <Header />
      <main className="flex-grow">
        <section className="relative overflow-hidden pb-12 pt-16 sm:pt-24">
          <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-[32rem] w-[32rem] rounded-full bg-brand/25 blur-[96px] motion-safe:animate-deriva" />
          <div aria-hidden className="pointer-events-none absolute -left-40 top-40 h-[28rem] w-[28rem] rounded-full bg-orange-200/50 blur-[96px] motion-safe:animate-deriva-b" />
          <div className="container-x relative">
            <p className="eyebrow animate-fade-up">Guías gratuitas</p>
            <h1 className="delay-1 mt-4 max-w-3xl animate-fade-up text-5xl font-semibold leading-[1.02] tracking-tightest sm:text-7xl">
              Entiende el tema antes de medirte.
            </h1>
            <p className="delay-2 mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-ink-500">
              Cada guía te explica el tema, te deja probar 5 preguntas y te da una primera definición de lo que tienes. Además, un PDF de dos páginas. Sin correo, sin registro.
            </p>
            <div className="delay-3 relative mt-12 inline-flex animate-fade-up items-end gap-4 rounded-[2rem] bg-white/60 px-8 py-6 shadow-lift ring-1 ring-white/80 backdrop-blur-2xl">
              <span className="text-gradient font-display text-7xl font-semibold leading-none tracking-tightest sm:text-8xl">{lista.length}</span>
              <span className="pb-2 text-sm font-semibold leading-tight text-ink-500">
                guías gratis
                <br />
                con muestra de 5 preguntas
              </span>
            </div>
          </div>
        </section>

        <section className="pb-28">
          <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {lista.map((t) => (
              <Link
                key={t.id}
                href={`/guias/${t.id}`}
                data-vida
                className="group relative flex h-full flex-col overflow-hidden rounded-4xl bg-white/60 shadow-soft ring-1 ring-black/[0.05] transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-lift"
              >
                {/* La portada del test llena la tarjeta de borde a borde. */}
                <div className="relative">
                  <Portada id={t.id} nombre={t.name} className="aspect-[16/11] transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-deep shadow-soft">Gratis</span>
                  <span className="absolute right-4 top-4 rounded-full bg-black/45 px-3 py-1 text-xs font-medium text-white backdrop-blur">5 preguntas · PDF</span>
                </div>
                {/* Vidrio claro que flota sobre la portada. */}
                <div className="relative mx-2 -mt-8 mb-2 flex flex-1 flex-col rounded-3xl bg-white/75 p-6 ring-1 ring-white/80 backdrop-blur-xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">{t.kicker}</p>
                  <h2 className="mt-2 text-xl font-semibold leading-snug text-ink">{GUIAS[t.id]}</h2>
                  <p className="mt-auto flex items-center justify-between pt-6 text-base">
                    <span className="text-ink-400">{t.name}</span>
                    <span className="font-semibold text-brand-deep transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">Abrir →</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
