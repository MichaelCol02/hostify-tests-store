import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Portada from '@/components/Portada'
import { juegos } from '@/lib/catalog'
import { colorVivo, marcaDe } from '@/lib/marcas'
import { formatPrecio, getTestPrice, MONEDA } from '@/lib/pricing'

export const revalidate = 600
export const metadata: Metadata = {
  title: 'Juegos y recursos para equipos — Hostify',
  description:
    'Juegos en vivo para abrir reuniones, capacitaciones y talleres. Tú proyectas, todos juegan desde su celular con un código. Pruébalos gratis.',
  alternates: { canonical: '/recursos' },
}

/** La meta del primer trimestre de 2027. El número de abajo se cuenta solo. */
const META = 100

const USOS = [
  { t: 'Reuniones', d: 'Cinco minutos al empezar y el equipo llega despierto al primer punto.' },
  { t: 'Capacitaciones', d: 'Rompe el hielo antes del contenido y recupera la atención después del almuerzo.' },
  { t: 'Talleres y coaching', d: 'Dinámicas listas para facilitadores: sin materiales, sin preparar nada.' },
  { t: 'Convenciones', d: 'Pantalla grande, celulares y un salón entero jugando al mismo tiempo.' },
]

export default function RecursosPage() {
  const lista = juegos()
  const precio = formatPrecio(getTestPrice(1))
  return (
    <>
      <Header tone="dark" />
      <main className="flex-grow">
        <section className="relative overflow-hidden bg-ink-900 pb-24 pt-16 text-white sm:pb-32 sm:pt-24">
          {/* Luz ambiental: los colores de los juegos iluminan el fondo. */}
          <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-0 h-[32rem] w-[32rem] rounded-full bg-[#E5383B] opacity-30 blur-[128px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-32 h-[32rem] w-[32rem] rounded-full bg-[#14A098] opacity-30 blur-[128px]" />
          <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-[48rem] -translate-x-1/2 rounded-full bg-brand opacity-20 blur-[112px]" />

          <div className="container-x relative">
            <p className="inline-flex animate-fade-up items-center gap-2 rounded-full bg-white/[0.07] py-1.5 pl-1.5 pr-4 text-sm text-white/80 ring-1 ring-white/10 backdrop-blur">
              <span className="rounded-full bg-gradient-to-b from-brand to-brand-deep px-2.5 py-0.5 text-xs font-semibold text-white">Nuevo lanzamiento</span>
              Juegos en vivo para equipos
            </p>
            <h1 className="delay-1 mt-6 max-w-4xl animate-fade-up text-5xl font-semibold leading-[1.02] tracking-tightest sm:text-7xl">
              El recurso que salva tu reunión.
            </h1>
            <p className="delay-2 mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-white/70">
              Tú proyectas la pantalla, todos escanean un código y juegan desde su celular. Sirven para abrir una reunión,
              arrancar una capacitación o integrar a un equipo. Nadie instala nada.
            </p>
            <div className="delay-3 mt-8 flex animate-fade-up flex-col gap-3 sm:flex-row">
              <a href="#juegos" className="btn-primary px-8 py-4 text-base">Ver los juegos</a>
              <a href="#como" className="btn-ghost-dark px-8 py-4 text-base backdrop-blur-md">Cómo funciona</a>
            </div>

            {/* Vidrio en capas: el precio es el número que importa. */}
            <div className="delay-4 relative mt-16 max-w-4xl animate-fade-up">
              <div className="relative grid gap-2 rounded-[2rem] bg-white/[0.07] p-2 shadow-[0_32px_96px_-24px_rgba(0,0,0,.8)] ring-1 ring-white/15 backdrop-blur-2xl sm:grid-cols-[1.3fr,2fr]">
                <div className="rounded-3xl bg-white/[0.09] p-6 ring-1 ring-white/20 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">Cada juego, por uso</p>
                  <p className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-7xl font-semibold leading-none tracking-tightest sm:text-8xl">{precio}</span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/55">{MONEDA}</span>
                  </p>
                  <p className="mt-4 text-xs text-white/55">Un solo pago. Juega todo tu grupo.</p>
                </div>
                <dl className="grid grid-cols-3 divide-x divide-white/10 p-4 sm:p-6">
                  {[
                    { k: '3 días', v: 'para ensayar y jugar, con las salas que necesites' },
                    { k: '$0', v: 'pagan los jugadores: solo escanean' },
                    { k: 'Gratis', v: 'la demostración, antes de comprar' },
                  ].map((s) => (
                    <div key={s.v} className="flex flex-col justify-center px-3 sm:px-6">
                      <dd className="font-display text-lg font-semibold tracking-tight sm:text-3xl">{s.k}</dd>
                      <dt className="mt-2 text-xs leading-snug text-white/55">{s.v}</dt>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section id="juegos" className="scroll-mt-20 py-16 sm:py-24">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="eyebrow">Ya disponibles</p>
                <h2 className="mt-4 text-4xl font-semibold leading-[1.05] sm:text-5xl">Elige tu juego y pruébalo ya.</h2>
              </div>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {lista.map((t) => {
                const color = colorVivo(marcaDe(t.id, t.name))
                return (
                  <article key={t.id} className="group flex flex-col overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-black/[0.05] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                    <Link href={`/tests/${t.id}`} className="relative block overflow-hidden">
                      <Portada id={t.id} nombre={t.name} className="aspect-[16/10] transition-transform duration-700 group-hover:scale-[1.03]" escala={0.9} />
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: color }} />
                        Nuevo
                      </span>
                    </Link>
                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color }}>
                        Desde {t.juego!.desde} personas · {t.juego!.partida}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold leading-tight">{t.name}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{t.description}</p>
                      <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                        <Link href={`/tests/${t.id}#demo`} className="rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90" style={{ background: color }}>
                          Ver la demostración
                        </Link>
                        <Link href={`/tests/${t.id}#empezar`} className="btn-ghost px-6 py-3 text-sm">
                          Activarlo · {formatPrecio(getTestPrice(t.credits))}
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="como" className="scroll-mt-20 bg-ink-100 py-16 sm:py-24">
          <div className="container-x">
            <div className="max-w-2xl">
              <p className="eyebrow">Cómo funciona</p>
              <h2 className="mt-4 text-4xl font-semibold leading-[1.05] sm:text-5xl">Como un concurso de televisión, en tu sala de juntas.</h2>
            </div>
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                { t: 'Lo activas', d: `Pagas ${precio} una sola vez. Desde ese momento tienes 3 días para ensayar y jugar.` },
                { t: 'Lo proyectas', d: 'Abres el juego en tu computador y compartes la pantalla en el televisor, el videobeam o la videollamada.' },
                { t: 'Todos escanean', d: 'Cada persona entra con el código QR desde su celular. Sin descargar nada, sin registrarse y sin pagar.' },
              ].map((p, i) => (
                <li key={p.t} className="rounded-3xl bg-white p-8 shadow-soft ring-1 ring-black/[0.05]">
                  <span className="font-display text-6xl font-semibold leading-none tracking-tight text-brand">{i + 1}</span>
                  <h3 className="mt-4 text-xl font-semibold">{p.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{p.d}</p>
                </li>
              ))}
            </ol>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {USOS.map((u) => (
                <div key={u.t} className="rounded-3xl bg-white/70 p-6 ring-1 ring-black/[0.05]">
                  <h3 className="text-base font-semibold">{u.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{u.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="container-x grid gap-6 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-[2rem] bg-ink-900 p-8 text-white shadow-lift sm:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand opacity-40 blur-[96px]" />
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">La meta de este trimestre</p>
                <p className="mt-2 flex items-baseline gap-3">
                  <span className="font-display text-8xl font-semibold leading-none tracking-tightest sm:text-9xl">{lista.length}</span>
                  <span className="font-display text-3xl font-semibold text-white/50">de {META}</span>
                </p>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
                  Estamos construyendo {META} juegos y dinámicas para equipos antes del 31 de marzo de 2027. Cada semana llegan nuevos.
                </p>
              </div>
            </div>
            <Link href="/crecimiento" className="group relative overflow-hidden rounded-[2rem] p-8 text-white shadow-lift transition-transform duration-500 hover:-translate-y-1 sm:p-10" style={{ background: 'linear-gradient(160deg,#43306E,#C8607A 60%,#F3B562)' }}>
              <div className="relative">
                <p className="inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ring-1 ring-white/30 backdrop-blur">Gratis</p>
                <h2 className="mt-6 text-4xl font-semibold leading-[1.05] sm:text-5xl">Declaro con confianza</h2>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-white/85">
                  Una declaración para tu día, inspirada en la Biblia. Elige un área de tu vida y recibe la tuya. Sin registro y sin pagar.
                </p>
                <span className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition group-hover:translate-x-1">Recibir mi declaración →</span>
              </div>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
