import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Portada from '@/components/Portada'
import FichaHistoria from '@/components/FichaHistoria'
import TestAccess from '@/components/TestAccess'
import { CATALOG, estaPublicado, fechaLarga, getCatalogTest } from '@/lib/catalog'
import { formatPrecio, getCheapestPerTest, getTestPrice, MONEDA } from '@/lib/pricing'
import StickyBuyBar from '@/components/StickyBuyBar'
import MuestraInforme from '@/components/MuestraInforme'
import GuiaGratis from '@/components/GuiaGratis'
import { AVISO_USO, fuenteDe } from '@/lib/creditos'
import { marcaDe } from '@/lib/marcas'
import { tiempoAbierto } from '@/lib/acceso'
import JuegoVitrina from '@/components/JuegoVitrina'


/** La oferta entra y sale por fecha, asi que la pagina se rehace sola cada 10
 *  minutos. Sin esto habria que publicar a mano el dia que empieza y el que termina. */
export const revalidate = 600
export function generateStaticParams() {
  return CATALOG.map((t) => ({ id: t.id }))
}

export async function generateMetadata(props: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const params = await props.params;
  const test = getCatalogTest(params.id)
  if (!test) return {}
  const title = `${test.name} — Hostify Tests`
  return {
    title,
    description: test.description,
    alternates: { canonical: `/tests/${test.id}` },
    openGraph: {
      type: 'website',
      locale: 'es_CO',
      siteName: 'Hostify Tests', images: ['/opengraph-image'],
      title,
      description: test.description,
      url: `/tests/${test.id}`,
    },
    twitter: { card: 'summary_large_image', title, description: test.description },
  }
}

export default async function TestPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const test = getCatalogTest(params.id)
  if (!test) notFound()

  const precio = getTestPrice(test.credits)
  const aLaVenta = estaPublicado(test)
  const marca = marcaDe(test.id, test.name)
  const faq = [
    {
      q: test.juego ? '¿Cuánto cuesta este juego?' : '¿Cuánto cuesta este test?',
      a: `${formatPrecio(precio)} ${MONEDA}${test.people > 1 ? ', e incluye a las dos personas' : test.grupo ? ', un solo pago para todo el grupo' : ''}. ${test.juego ? 'Los jugadores no pagan: entran con el código de la pantalla.' : `Si compras varios de una vez, el precio por test baja hasta ${formatPrecio(getCheapestPerTest())}.`}`,
    },
    test.juego
      ? { q: '¿Cuánto tiempo tengo para usarlo?', a: `Desde que lo abres tienes ${tiempoAbierto(test.id)}. En ese tiempo puedes ensayar, abrir las salas que necesites y volver si se te cierra la ventana, sin pagar otra vez.` }
      : { q: '¿Cuánto tiempo tengo para responderlo?', a: `Al comenzar, el test queda abierto ${tiempoAbierto(test.id)}. Puedes cerrar la ventana y volver sin gastar otro crédito.` },
    { q: '¿Qué recibo al terminar?', a: test.deliver },
    { q: test.juego ? '¿Para qué grupos sirve?' : '¿Para quién es este test?', a: test.idealFor },
  ]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: test.name,
        description: test.description,
        category: test.juego ? 'Juego para equipos' : 'Evaluación de talento',
        brand: { '@type': 'Brand', name: 'Hostify' },
        offers: {
          '@type': 'Offer',
          price: precio.toFixed(2),
          priceCurrency: MONEDA,
          availability: aLaVenta ? 'https://schema.org/InStock' : 'https://schema.org/PreOrder',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="flex-grow">
        <section className="relative overflow-hidden pb-16 text-white sm:pb-24" style={{ background: marca.profundo }}>
          {/* Imagen a pantalla completa: la portada llena el ancho y se funde con el fondo. */}
          <div className="relative">
            <Portada id={test.id} nombre={test.name} className="h-[60svh] min-h-[22rem] sm:hidden" escala={0.92} />
            <Portada id={test.id} nombre={test.name} className="hidden h-[72svh] min-h-[30rem] sm:block" escala={0.4} />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-48"
              style={{ background: `linear-gradient(to bottom, transparent, ${marca.profundo})` }}
            />
            <div className="container-x absolute inset-x-0 top-6">
              <Link
                href={test.juego ? '/recursos' : '/tests'}
                className="inline-flex items-center gap-2 rounded-full bg-black/30 px-4 py-2 text-xs font-semibold text-white/85 ring-1 ring-white/15 backdrop-blur-md transition hover:text-white"
              >
                <span aria-hidden="true">←</span> {test.juego ? 'Todos los recursos' : 'Todos los tests'}
              </Link>
            </div>
          </div>

          {/* Luz ambiental: el color del test ilumina el panel desde atras. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 h-[32rem] w-[64rem] -translate-x-1/2 rounded-full opacity-40 blur-[128px]"
            style={{ background: marca.fondo[1] }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 bottom-32 h-64 w-64 rounded-full opacity-30 blur-[96px]"
            style={{ background: marca.acento }}
          />

          <div className="container-x relative -mt-28 animate-fade-up sm:-mt-32">
            {/* Vidrio en capas: un panel sobre la imagen y, dentro, otra capa con el precio. */}
            <div className="grid items-center gap-8 rounded-[2rem] bg-white/[0.07] p-6 shadow-[0_32px_96px_-24px_rgba(0,0,0,.7)] ring-1 ring-white/15 backdrop-blur-2xl sm:p-10 lg:grid-cols-[1.5fr,1fr] lg:gap-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: marca.acento }}>{test.kicker}</p>
                <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tighter text-white sm:text-5xl">{test.name}</h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">{test.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {test.modules.map((m) => (
                    <span key={m} className="rounded-full bg-white/[0.08] px-4 py-2 text-xs font-medium text-white/80 ring-1 ring-white/10">
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-white/[0.09] p-6 ring-1 ring-white/20 backdrop-blur-xl sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">Precio</p>
                <p className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-6xl font-semibold leading-none tracking-tighter text-white">{formatPrecio(precio)}</span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-white/55">{MONEDA}</span>
                </p>
                <p className="mt-2 text-xs text-white/55">
                  {test.juego ? 'Un solo pago. Juega todo el grupo durante 3 días.' : test.people > 1 ? 'Incluye a los dos' : test.grupo ? 'Un solo pago para todo el grupo' : `o ${formatPrecio(getCheapestPerTest())} por test en el paquete Equipo`}
                </p>
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                  {[
                    { k: 'Duración', v: test.duration },
                    test.juego
                      ? { k: 'Jugadores', v: `Desde ${test.juego.desde}` }
                      : { k: test.taller ? 'Momentos' : test.people > 1 ? 'Preguntas c/u' : 'Preguntas', v: String(test.questions) },
                  ].map((s) => (
                    <div key={s.k}>
                      <dt className="text-xs uppercase tracking-wider text-white/50">{s.k}</dt>
                      <dd className="mt-1 text-base font-semibold text-white">{s.v}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  href="#empezar"
                  className="mt-6 flex w-full items-center justify-center rounded-full bg-white px-6 py-4 text-base font-semibold transition hover:bg-white/90"
                  style={{ color: marca.profundo }}
                >
                  {aLaVenta ? (test.juego ? 'Activar el juego completo' : test.taller ? 'Empezar el taller' : 'Hacer el test') : `Llega el ${fechaLarga(test)}`}
                </a>
                {test.juego && (
                  <a href="#demo" className="mt-3 flex w-full items-center justify-center rounded-full bg-white/10 px-6 py-4 text-base font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15">
                    Probar la demostración gratis
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {test.juego ? <JuegoVitrina test={test} /> : <FichaHistoria test={test} />}

        <MuestraInforme id={test.id} aLaVenta={aLaVenta} />

        <GuiaGratis id={test.id} nombre={test.name} />

        {test.video && (
          <section className="pb-16">
            <div className="container-x">
              <div className="grid items-center gap-10 rounded-4xl bg-ink-900 p-6 text-white shadow-lift sm:p-10 lg:grid-cols-[auto,1fr] lg:gap-14">
                <video
                  className="mx-auto aspect-[9/16] w-full max-w-[320px] rounded-[1.75rem] bg-black object-cover ring-1 ring-white/10"
                  src={test.video.src}
                  poster={test.video.poster}
                  controls
                  playsInline
                  preload="none"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">En video</p>
                  <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">{test.video.titulo}</h2>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/65">{test.video.texto}</p>
                  {aLaVenta && (
                    <a href="#empezar" className="mt-8 inline-flex rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-deep">
                      Hacer el test
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        <section id="empezar" className="scroll-mt-20 pb-28 pt-14">
          <div className="container-x delay-3 animate-fade-up">
            {!aLaVenta ? (
              <div className="rounded-4xl bg-ink-900 p-8 text-white shadow-lift sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">Próximo lanzamiento</p>
                <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">Llega el {fechaLarga(test)}.</h2>
                <p className="mt-4 max-w-xl text-white/65">{test.deliver}</p>
                <p className="mt-4 max-w-xl text-white/65">
                  Ese día se abre aquí mismo. Si ya tienes créditos, te sirven para este test.
                </p>
                <Link href="/precios" className="mt-7 inline-flex rounded-full bg-brand px-6 py-3 font-semibold text-white">
                  Ver paquetes de créditos
                </Link>
              </div>
            ) : (
            <>
            <ul className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-400">
              {(test.juego ? ['Pago único', 'Sin suscripción', 'Los jugadores no pagan'] : ['Pago único', 'Sin suscripción', 'Resultado al terminar']).map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand" />
                  {t}
                </li>
              ))}
            </ul>
            <TestAccess test={test} />
            </>
            )}
            <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-ink-500">
              {fuenteDe(test.id)} {test.juego ? 'Juego original de Hostify.' : AVISO_USO}{' '}
              <Link href="/legal/fuentes" className="underline underline-offset-2">Fuentes y reconocimientos</Link>
            </p>
          </div>
        </section>
      </main>
      {aLaVenta && <StickyBuyBar test={test} />}
      <Footer />
    </>
  )
}
