import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import TestCard from '@/components/TestCard'
import CatalogoFiltrable from '@/components/CatalogoFiltrable'
import { proximos, publicados } from '@/lib/catalog'
import { formatPrecio, getCheapestPerTest, getTestPrice } from '@/lib/pricing'


/** La oferta entra y sale por fecha, asi que la pagina se rehace sola cada 10
 *  minutos. Sin esto habria que publicar a mano el dia que empieza y el que termina. */
export const revalidate = 600
export const metadata: Metadata = {
  title: 'Tests — Hostify',
  description: 'Tests para conocerte, amar mejor a tu pareja, criar con intención y liderar tu equipo.',
}

export default function TestsPage() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        <section className="pb-6 pt-16 sm:pt-24">
          <div className="container-x">
            <p className="eyebrow animate-fade-up">Catálogo · {publicados().length} tests</p>
            <h1 className="delay-1 mt-4 max-w-3xl animate-fade-up text-5xl font-semibold leading-[1.02] tracking-tightest sm:text-7xl">
              Elige por dónde empezar.
            </h1>
            <p className="delay-2 mt-6 max-w-xl animate-fade-up text-lg text-ink-500">
              Tests profundos para conocerte a ti y a los que amas. Cada uno cuesta {formatPrecio(getTestPrice(1))}, pago único.{' '}
              <Link href="/precios" className="font-semibold text-brand-deep hover:underline">
                Desde {formatPrecio(getCheapestPerTest())} por test en paquete →
              </Link>
            </p>
          </div>
        </section>

        <section className="pb-28">
          <div className="container-x">
            <CatalogoFiltrable />
          </div>
        </section>

        {proximos().length > 0 && (
          <section className="pb-28">
            <div className="container-x">
              <p className="eyebrow">Próximamente</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">Dos tests nuevos cada mes.</h2>
              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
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
