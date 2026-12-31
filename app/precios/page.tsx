import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PricingCards from '@/components/PricingCards'
import PaseTotal from '@/components/PaseTotal'
import { CREDIT_PACKS, PASARELA, textosPrecio } from '@/lib/pricing'
import { publicados } from '@/lib/catalog'
import MuroPortadas from '@/components/MuroPortadas'
import { TONOS } from '@/lib/tonos'


/** La oferta entra y sale por fecha, asi que la pagina se rehace sola cada 10
 *  minutos. Sin esto habria que publicar a mano el dia que empieza y el que termina. */
export const revalidate = 600
export const metadata: Metadata = {
  title: 'Precios — Hostify Tests',
  // Precio normal: los metadatos se arman al publicar y no deben quedarse con una oferta vencida.
  description: `${textosPrecio(CREDIT_PACKS).lista}. Pago único, créditos sin vencimiento.`,
}

const INCLUDED = (cuantos: number) => [
  `Acceso a los ${cuantos} tests`,
  'Cada test abierto 24 horas',
  'Resultados al terminar',
  'Úsalos en ti, tu pareja, tus hijos o tu equipo',
  `Pago seguro con ${PASARELA}`,
  'Créditos sin vencimiento',
]

export default function PreciosPage() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        <section className="relative overflow-hidden pb-16 pt-16 text-center sm:pt-24">
          {/* Imagen a pantalla completa: todo lo que se puede hacer con un crédito. */}
          <MuroPortadas claro className="h-[44rem]" />
          <div className="container-x relative">
            <p className="eyebrow animate-fade-up">Precios</p>
            <h1 className="delay-1 mx-auto mt-4 max-w-4xl animate-fade-up text-5xl font-semibold leading-[1.02] tracking-tightest sm:text-7xl">
              Paga por tests. <span className="text-gradient">No por meses.</span>
            </h1>
            <p className="delay-2 mx-auto mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-ink-500">
              Un crédito es un test completo. Los compras una vez y los usas en el test que quieras, para ti o para los que amas.
            </p>

            {/* Vidrio en capas: el precio más bajo por test va primero. */}
            <div className="delay-3 relative mx-auto mt-16 max-w-3xl animate-fade-up text-left">
              <div aria-hidden="true" className="pointer-events-none absolute -inset-x-8 -bottom-16 top-8 rounded-full bg-brand opacity-20 blur-[96px]" />
              <div className="relative grid gap-2 rounded-[2rem] bg-white/60 p-2 shadow-lift ring-1 ring-white/80 backdrop-blur-2xl sm:grid-cols-[1.4fr,1fr]">
                <div className="rounded-3xl bg-white/70 p-6 ring-1 ring-white sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">Cada test, desde</p>
                  <p className="text-gradient mt-2 font-display text-7xl font-semibold leading-none tracking-tightest sm:text-8xl">{textosPrecio().porPersonaEquipo}</p>
                  <p className="mt-4 text-xs text-ink-500">en el paquete Equipo · pago único</p>
                </div>
                <dl className="grid grid-cols-2 divide-x divide-black/[0.07] p-4 sm:grid-cols-1 sm:divide-x-0 sm:divide-y sm:p-6">
                  <div className="flex flex-col justify-center px-3 sm:px-2 sm:pb-4">
                    <dd className="font-display text-3xl font-semibold tracking-tight">{publicados().length}</dd>
                    <dt className="mt-2 text-xs leading-snug text-ink-500">tests para usar tus créditos</dt>
                  </div>
                  <div className="flex flex-col justify-center px-3 sm:px-2 sm:pt-4">
                    <dd className="font-display text-3xl font-semibold tracking-tight">0</dd>
                    <dt className="mt-2 text-xs leading-snug text-ink-500">mensualidades. No vencen</dt>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden pb-24 pt-8">
          <div aria-hidden="true" className="pointer-events-none absolute -left-32 bottom-16 h-[28rem] w-[28rem] rounded-full opacity-25 blur-[128px] motion-safe:animate-deriva" style={{ background: '#FF6B2C' }} />
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-48 h-[28rem] w-[28rem] rounded-full opacity-25 blur-[128px] motion-safe:animate-deriva-b" style={{ background: TONOS.liderazgo.c }} />
          <div className="container-x delay-3 relative animate-fade-up">
            <div className="mb-16">
              <PaseTotal />
            </div>
            <PricingCards />
          </div>
        </section>

        <section className="relative overflow-hidden pb-32">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/4 top-0 h-80 w-[32rem] rounded-full opacity-20 blur-[128px]" style={{ background: TONOS.familia.c }} />
          <div className="container-x relative">
            <div className="rounded-4xl bg-white/60 p-8 shadow-soft ring-1 ring-white/80 backdrop-blur-xl sm:p-12">
              <h2 className="text-2xl font-semibold sm:text-4xl">Todo incluido en cada test.</h2>
              <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                {INCLUDED(publicados().length).map((item) => (
                  <li key={item} className="flex items-center gap-3 text-base text-ink-700">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-deep">
                      <svg width="11" height="11" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                        <path d="M2 5.2 4.1 7.3 8 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
