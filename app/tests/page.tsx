import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import TestCard from '@/components/TestCard'
import CatalogoFiltrable from '@/components/CatalogoFiltrable'
import Elegidor from '@/components/Elegidor'
import Top10 from '@/components/Top10'
import MuroPortadas from '@/components/MuroPortadas'
import { TONOS } from '@/lib/tonos'
import { datosReales } from '@/lib/datos-reales'
import { proximos, publicados } from '@/lib/catalog'
import { formatPrecio, getCheapestPerTest, getTestPrice } from '@/lib/pricing'


/** La oferta entra y sale por fecha, asi que la pagina se rehace sola cada 10
 *  minutos. Sin esto habria que publicar a mano el dia que empieza y el que termina. */
export const revalidate = 600
export const metadata: Metadata = {
  title: 'Tests — Hostify',
  description: 'Tests para conocerte, amar mejor a tu pareja, criar con intención y liderar tu equipo.',
}

export default async function TestsPage() {
  const datos = await datosReales()
  return (
    <>
      <Header />
      <main className="flex-grow">
        <section className="relative overflow-hidden pb-16 pt-16 sm:pt-24">
          {/* Imagen a pantalla completa: el catálogo entero detrás del título. */}
          <MuroPortadas claro className="h-[48rem]" />
          <div className="container-x relative">
            <p className="eyebrow animate-fade-up">Catálogo</p>
            <h1 className="delay-1 mt-4 max-w-3xl animate-fade-up text-5xl font-semibold leading-[1.02] tracking-tightest sm:text-7xl">
              Elige por dónde empezar.
            </h1>
            <p className="delay-2 mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-ink-500">
              Tests profundos para conocerte a ti y a los que amas. Pagas una sola vez, sin suscripción.
            </p>

            {/* Vidrio en capas: el número que importa va primero. */}
            <div className="delay-3 relative mt-16 max-w-4xl animate-fade-up">
              <div aria-hidden="true" className="pointer-events-none absolute -inset-x-8 -bottom-16 top-8 rounded-full bg-brand opacity-20 blur-[96px]" />
              <div className="relative grid gap-2 rounded-[2rem] bg-white/60 p-2 shadow-lift ring-1 ring-white/80 backdrop-blur-2xl sm:grid-cols-[1.2fr,2fr]">
                <div className="rounded-3xl bg-white/70 p-6 ring-1 ring-white sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">Tests para elegir</p>
                  <p className="text-gradient mt-2 font-display text-7xl font-semibold leading-none tracking-tightest sm:text-8xl">{publicados().length}</p>
                  <a href="#todos" className="mt-4 inline-block text-base font-semibold text-brand-deep hover:underline">Ver todos por tema →</a>
                </div>
                <dl className="grid grid-cols-2 divide-x divide-black/[0.07] p-4 sm:p-6">
                  <div className="flex flex-col justify-center px-3 sm:px-6">
                    <dd className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">{formatPrecio(getTestPrice(1))}</dd>
                    <dt className="mt-2 text-xs leading-snug text-ink-500">cada test, pago único</dt>
                  </div>
                  <div className="flex flex-col justify-center px-3 sm:px-6">
                    <dd className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">{formatPrecio(getCheapestPerTest())}</dd>
                    <dt className="mt-2 text-xs leading-snug text-ink-500">
                      por test en paquete.{' '}
                      <Link href="/precios" className="font-semibold text-brand-deep hover:underline">Ver paquetes →</Link>
                    </dt>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Antes del catálogo completo, dos atajos para no perderse entre tantos. */}
        <section className="relative overflow-hidden pb-16 pt-8">
          <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-16 h-[28rem] w-[28rem] rounded-full opacity-25 blur-[128px] motion-safe:animate-deriva" style={{ background: TONOS.autoconocimiento.c }} />
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-64 h-[28rem] w-[28rem] rounded-full opacity-25 blur-[128px] motion-safe:animate-deriva-b" style={{ background: TONOS.amor.c }} />
          <div className="container-x relative space-y-16">
            <Elegidor />
            <Top10 datos={datos} />
          </div>
        </section>

        <section id="todos" className="relative scroll-mt-20 pb-32 pt-8">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -right-32 top-48 h-[32rem] w-[32rem] rounded-full opacity-20 blur-[128px]" style={{ background: TONOS.familia.c }} />
            <div className="absolute -left-32 top-[64rem] h-[32rem] w-[32rem] rounded-full opacity-20 blur-[128px]" style={{ background: TONOS.liderazgo.c }} />
          </div>
          <div className="container-x relative">
            <p className="eyebrow">El catálogo completo</p>
            <h2 className="mb-8 mt-3 text-3xl font-semibold leading-tight sm:text-4xl">Todos los tests, por tema.</h2>
            <CatalogoFiltrable />
          </div>
        </section>

        {proximos().length > 0 && (
          <section className="pb-28">
            <div className="container-x">
              <p className="eyebrow">Próximamente</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">Dos tests nuevos cada mes.</h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {proximos().map((test) => (
                  <TestCard key={test.id} test={test} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
