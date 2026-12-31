import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { publicados } from '@/lib/catalog'
import { GUIAS, guiaDe } from '@/lib/guias'

export const metadata: Metadata = {
  title: 'Guías gratuitas — Hostify',
  description: 'Una guía de dos páginas por cada test: qué mide, señales para reconocerte y un ejercicio de 5 minutos. Gratis, en PDF.',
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
              Cada guía cabe en dos páginas: qué mide el test, señales para reconocerte y un ejercicio de 5 minutos. Sin correo, sin registro.
            </p>
            <div className="delay-3 relative mt-12 inline-flex animate-fade-up items-end gap-4 rounded-[2rem] bg-white/60 px-8 py-6 shadow-lift ring-1 ring-white/80 backdrop-blur-2xl">
              <span className="text-gradient font-display text-7xl font-semibold leading-none tracking-tightest sm:text-8xl">{lista.length}</span>
              <span className="pb-2 text-sm font-semibold leading-tight text-ink-500">
                guías en PDF
                <br />
                para descargar gratis
              </span>
            </div>
          </div>
        </section>

        <section className="pb-28">
          <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lista.map((t) => (
              <article key={t.id} data-vida className="flex flex-col rounded-3xl border border-white bg-white/70 p-6 shadow-soft backdrop-blur transition hover:shadow-lift">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-deep">{t.kicker}</p>
                <h2 className="mt-2 text-2xl font-semibold leading-tight tracking-tighter text-ink">{t.name}</h2>
                <p className="mt-3 flex-grow text-base leading-relaxed text-ink-500">{GUIAS[t.id]}</p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a href={guiaDe(t.id)!} download className="btn-dark inline-flex items-center gap-2 px-5 py-3 text-sm">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5M4 20h16" />
                    </svg>
                    Descargar guía
                  </a>
                  <Link href={`/tests/${t.id}`} className="text-sm font-semibold text-brand-deep hover:underline">
                    Ver el test →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
