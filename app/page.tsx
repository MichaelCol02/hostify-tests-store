import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import TestCard from '@/components/TestCard'
import PricingCards from '@/components/PricingCards'
import PaseTotal from '@/components/PaseTotal'
import BannerBlackFriday from '@/components/BannerBlackFriday'
import ReportPreview from '@/components/ReportPreview'
import QueQuieresEntender from '@/components/QueQuieresEntender'
import TeamContactButton from '@/components/TeamContactButton'
import BannerLanzamiento from '@/components/BannerLanzamiento'
import TituloRotativo from '@/components/TituloRotativo'
import Portada from '@/components/Portada'
import Trayectoria from '@/components/Trayectoria'
import TresPuertas from '@/components/TresPuertas'
import { esNuevo, fechaLarga, proximos, publicados } from '@/lib/catalog'
import { PASARELA, textosPrecio } from '@/lib/pricing'
import { TONOS } from '@/lib/tonos'


/** La oferta entra y sale por fecha, asi que la pagina se rehace sola cada 10
 *  minutos. Sin esto habria que publicar a mano el dia que empieza y el que termina. */
export const revalidate = 600
/** En la portada van pocos tests y bien elegidos; el catálogo completo vive en /tests. */
const DESTACADOS = ['oratoria', 'lenguajes-amor-pareja', 'areas-vida', 'temperamento-hijo', 'apego', 'vendedor-alto-nivel']
const PALABRAS = ['cero','una','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince']

// Los tres pasos, cada uno con el color de una familia de tests.
const STEPS = [
  {
    n: '1',
    c: TONOS.amor.c,
    title: 'Elige tu test',
    body: 'El que más te hable hoy: sobre ti, tu pareja, tus hijos o tu equipo. Pagas una sola vez, sin suscripción.',
    icon: 'M4 6h16M4 12h10M4 18h7',
  },
  {
    n: '2',
    c: TONOS.familia.c,
    title: 'Responde con calma',
    body: 'Desde tu celular, a tu ritmo. Tienes 24 horas: puedes cerrar y volver sin pagar otra vez.',
    icon: 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  },
  {
    n: '3',
    c: TONOS.autoconocimiento.c,
    title: 'Recibe tu lectura',
    body: 'Apenas terminas: tu resultado explicado en palabras sencillas y pasos concretos para vivirlo en casa.',
    icon: 'M5 12l4 4L19 6',
  },
]

const FAQ = [
  { q: '¿Es un diagnóstico psicológico?', a: 'No. Son herramientas de autoconocimiento basadas en modelos reconocidos, como los de Gary Chapman o Howard Gardner, explicadas en palabras sencillas. Si estás pasando por un momento difícil, te recomendamos buscar acompañamiento profesional.' },
  { q: '¿Cómo funciona el test en pareja?', a: 'Responden los dos y reciben tres lecturas: la de cada uno y una de pareja. En «Los 5 lenguajes del amor en pareja» cada uno puede responder en su propio celular, con un enlace que le compartes, o los dos en el mismo.' },
  { q: '¿Cuánto tiempo tengo para responder?', a: 'Al empezar, el test queda abierto 24 horas. Puedes cerrar la ventana y volver a terminarlo sin pagar otra vez.' },
  { q: '¿Qué es un crédito?', a: 'Un crédito es un test completo. Si compras un paquete de tres, tienes tres tests para usar en el que quieras: para ti, tu pareja, tus hijos o alguien de tu equipo. No vencen.' },
  { q: '¿Es una suscripción?', a: 'No. Pagas una sola vez y no se renueva ni se cobra nada más.' },
  { q: '¿Cómo pago?', a: `A través de ${PASARELA}. Nunca vemos ni guardamos los datos de tu tarjeta.` },
]

export default function Home() {
  // Se calcula en cada render: el día del lanzamiento el test nuevo aparece solo.
  const CATALOGO = publicados()
  const siguiente = proximos()[0]
  const recien = CATALOGO.find((t) => esNuevo(t))
  const cuantos = PALABRAS[CATALOGO.length] ?? String(CATALOGO.length)
  const Cuantos = cuantos.charAt(0).toUpperCase() + cuantos.slice(1)
  const precio = textosPrecio()
  const destacados = DESTACADOS.map((id) => CATALOGO.find((t) => t.id === id)).filter((t): t is (typeof CATALOGO)[number] => !!t)
  // Un lanzamiento reciente siempre se ve en la portada.
  if (recien && !destacados.some((t) => t.id === recien.id)) destacados.splice(1, 0, recien)
  const vitrina = destacados.slice(0, 5)
  return (
    <>
      <Header tone="dark" />
      <main className="flex-grow">
        <BannerBlackFriday />

        {/* Hero */}
        <section className="relative overflow-hidden bg-ink-900 pb-24 pt-16 text-white sm:pb-32 sm:pt-24">
          <div aria-hidden="true" className="bg-grid mask-fade-b pointer-events-none absolute inset-0" />

          <div className="container-x relative text-center">
            <Link
              href={recien ? `/tests/${recien.id}` : '/precios'}
              className="inline-flex animate-fade-up items-center gap-2 rounded-full bg-white/[0.07] py-1.5 pl-1.5 pr-4 text-sm text-white/80 ring-1 ring-white/10 backdrop-blur transition hover:bg-white/10"
            >
              <span className="rounded-full bg-gradient-to-b from-brand to-brand-deep px-2.5 py-0.5 text-xs font-semibold text-white">Nuevo</span>
              {recien
                ? `Recién lanzado: ${recien.name}`
                : `Tests desde ${precio.desde} · Equipos desde ${precio.porPersonaEquipo} por persona`}
              <span aria-hidden="true" className="text-white/40">→</span>
            </Link>

            <TituloRotativo />
            <p className="delay-2 mx-auto mt-7 max-w-2xl animate-fade-up text-lg leading-relaxed text-white/60 sm:text-xl">
              {Cuantos} tests profundos para entenderte a ti y a los que amas: tu pareja, tus hijos y tu equipo. Cada uno con
              una lectura amplia, guías prácticas y un plan de 21 días. La mayoría toma menos de 25 minutos.
            </p>
            <div className="delay-3 mt-10 flex animate-fade-up flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/tests" className="btn-primary px-7 py-3.5 text-base">
                Hacer un test
              </Link>
              <Link href="#equipos" className="btn-ghost-dark px-7 py-3.5 text-base">
                Para equipos
              </Link>
            </div>
            <ul className="delay-4 mt-7 flex animate-fade-up flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/45">
              {['Resultados al instante', 'Tus créditos no vencen', `Pago seguro con ${PASARELA}`].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand" />
                  {t}
                </li>
              ))}
            </ul>

            <div className="delay-4 mt-20 animate-fade-up">
              <ReportPreview />
            </div>
          </div>
        </section>

        <Trayectoria />

        <BannerLanzamiento />

        {/* Stats */}
        <section className="border-b border-black/[0.06] bg-white">
          <div className="container-x grid grid-cols-2 gap-y-8 py-12 text-center lg:grid-cols-4">
            {[
              { k: String(CATALOGO.length), v: 'tests para conocerte' },
              { k: '< 25 min', v: 'la mayoría de los tests' },
              { k: '24 h', v: 'para terminar a tu ritmo' },
              { k: precio.porPersonaEquipo, v: 'por test en paquete Equipo' },
            ].map((s) => (
              <div key={s.v}>
                <p className="font-display text-4xl font-semibold tracking-tightest sm:text-5xl">{s.k}</p>
                <p className="mt-2 text-sm text-ink-500">{s.v}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tests */}
        <section className="py-24 sm:py-32">
          <div className="container-x">
            <div className="max-w-2xl">
              <p className="eyebrow">Los tests</p>
              <h2 className="mt-4 text-4xl font-semibold leading-[1.05] sm:text-6xl">
                ¿Para quién es?
                <br />
                <span className="text-ink-400">Empieza por tu puerta.</span>
              </h2>
            </div>
            <div className="mt-14">
              <TresPuertas />
            </div>

            <div className="mt-24 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="eyebrow">Los más elegidos</p>
                <h3 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">Por dónde empieza la mayoría.</h3>
              </div>
              <Link href="/tests" className="text-sm font-semibold text-brand-deep hover:underline">
                Ver los {CATALOGO.length} tests →
              </Link>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {vitrina.map((test, i) => (
                <div key={test.id} className={i === 0 ? 'md:col-span-2 lg:col-span-2' : ''}>
                  <TestCard test={test} featured={i === 0} />
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href="/tests" className="btn-dark px-7 py-3.5 text-base">
                Ver los {CATALOGO.length} tests
              </Link>
            </div>
            {siguiente && (
              <Link
                href={`/tests/${siguiente.id}`}
                className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-4xl bg-brand-soft px-7 py-5 transition hover:bg-brand/15"
              >
                <span className="text-[15px] text-ink-700">
                  <span className="font-semibold text-brand-deep">Próximo lanzamiento · {fechaLarga(siguiente)}</span>
                  <span className="mx-2 text-ink-300">|</span>
                  {siguiente.name}
                </span>
                <span className="text-sm font-semibold text-brand-deep">Ver de qué se trata →</span>
              </Link>
            )}
          </div>
        </section>

        {/* ¿Qué quieres entender? */}
        <section className="bg-white py-24 sm:py-28">
          <div className="container-x">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Por dónde empezar</p>
              <h2 className="mt-4 text-4xl font-semibold leading-[1.05] sm:text-5xl">¿Qué quieres entender hoy?</h2>
            </div>
            <div className="mt-10">
              <QueQuieresEntender />
            </div>
          </div>
        </section>

        {/* Para equipos */}
        <section id="equipos" className="scroll-mt-20 bg-white py-24 sm:py-28">
          <div className="container-x">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-ink-900 p-8 text-white sm:p-14">
              <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-brand/30 blur-3xl" />
              <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr,1fr]">
                <div>
                  <p className="eyebrow">Para empresas y equipos</p>
                  <h2 className="mt-4 text-4xl font-semibold leading-[1.05] text-white sm:text-5xl">
                    Conoce al equipo que ya tienes.
                  </h2>
                  <p className="mt-5 max-w-xl text-lg text-white/60">
                    Saber cómo decide, se relaciona y lidera cada persona cambia la forma de dirigirlas: a quién delegar,
                    a quién acompañar y quién está listo para crecer.
                  </p>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {[
                      'Créditos que reparte quien tú quieras',
                      `Desde ${precio.porPersonaEquipo} por persona`,
                      'Responden desde el celular',
                      'Sin vencimiento ni mensualidad',
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-2.5 text-[15px] text-white/80">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-3">
                  <TeamContactButton />
                  <Link href="/precios" className="btn-ghost-dark py-3.5">
                    Ver paquetes
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cómo funciona */}
        <section className="bg-white py-24 sm:py-32">
          <div className="container-x">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Cómo funciona</p>
              <h2 className="mt-4 text-4xl font-semibold leading-[1.05] sm:text-6xl">Tres pasos. Nada más.</h2>
            </div>
            <ol className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
              {/* La línea que une los pasos, solo en pantallas anchas. */}
              <div aria-hidden="true" className="absolute left-[16%] right-[16%] top-8 hidden h-0.5 md:block" style={{ background: `linear-gradient(90deg, ${STEPS[0].c}, ${STEPS[1].c}, ${STEPS[2].c})`, opacity: 0.35 }} />
              {STEPS.map((s) => (
                <li key={s.n} className="relative text-center">
                  <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full text-white shadow-lift ring-8 ring-white" style={{ background: s.c }}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d={s.icon} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: s.c }}>Paso {s.n}</p>
                  <h3 className="mt-2 text-2xl font-semibold">{s.title}</h3>
                  <p className="mx-auto mt-3 max-w-xs text-[15px] leading-relaxed text-ink-500">{s.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-14 text-center">
              <Link href="/tests" className="btn-primary px-7 py-3.5 text-base">
                Elegir mi test
              </Link>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="precios" className="py-24 sm:py-32">
          <div className="container-x">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Precios</p>
              <h2 className="mt-4 text-4xl font-semibold leading-[1.05] sm:text-6xl">
                Más tests. <span className="text-gradient">Menos por cada uno.</span>
              </h2>
              <p className="mt-5 text-lg text-ink-500">Pagas una sola vez, sin suscripción. Si compras varios, para ti, tu pareja o tus hijos, cada test sale más barato.</p>
            </div>
            <div className="mt-16">
              <PaseTotal />
            </div>
            <div className="mt-16">
              <PricingCards />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white py-24 sm:py-28">
          <div className="container-x grid gap-12 lg:grid-cols-[1fr,1.4fr]">
            <div>
              <p className="eyebrow">Preguntas</p>
              <h2 className="mt-4 text-4xl font-semibold leading-[1.05] sm:text-5xl">Lo que suelen preguntarnos.</h2>
            </div>
            <div className="divide-y divide-black/[0.07]">
              {FAQ.map((f) => (
                <details key={f.q} className="group py-6 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
                    {f.q}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink-100 text-ink transition group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-500">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Cierre */}
        <section className="px-5 py-24 sm:px-8">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-ink-900 pb-20 pt-16 text-center text-white sm:pb-24">
            {/* Resplandor con los colores de las familias de tests. */}
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-[10%] h-80 w-[40%] rounded-full opacity-40 blur-[110px]" style={{ background: TONOS.amor.c }} />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 right-[10%] h-80 w-[40%] rounded-full opacity-40 blur-[110px]" style={{ background: TONOS.autoconocimiento.c }} />

            {/* Cinta de portadas que pasa despacio. */}
            <div aria-hidden="true" className="relative mb-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
              <div className="flex w-max gap-4 motion-safe:animate-marquee">
                {[...CATALOGO, ...CATALOGO].map((t, i) => (
                  <Portada key={t.id + i} id={t.id} nombre={t.name} className="aspect-[16/10] w-48 shrink-0 rounded-2xl opacity-80 sm:w-56" />
                ))}
              </div>
            </div>

            <h2 className="relative mx-auto max-w-4xl px-6 text-4xl font-semibold leading-[1.08] text-white sm:text-6xl">
              <span style={{ color: '#B7A6FF' }}>Conócete.</span> <span style={{ color: '#FF8FAB' }}>Ama mejor.</span>{' '}
              <span className="block sm:inline" style={{ color: '#5FD4C4' }}>Deja huella en los tuyos.</span>
            </h2>
            <p className="relative mx-auto mt-6 max-w-xl px-6 text-lg text-white/60">
              Empieza hoy con el test que más te hable. Resultado al terminar y un plan para vivirlo.
            </p>
            <Link href="/tests" className="relative mt-10 inline-flex rounded-full bg-white px-8 py-4 text-base font-semibold text-ink transition hover:bg-white/90">
              Elegir mi test
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
