import Link from 'next/link'
import { juegos } from '@/lib/catalog'
import { colorVivo, marcaDe } from '@/lib/marcas'
import { formatPrecio, getTestPrice } from '@/lib/pricing'
import Portada from './Portada'

/** El lanzamiento de la zona de recursos, en la portada: los juegos en vivo
 *  y, al lado, la zona gratuita de Declaro con confianza. */
export default function RecursosPortada() {
  const lista = juegos().slice(0, 3)
  if (lista.length === 0) return null
  return (
    <section className="relative overflow-hidden bg-ink-900 py-16 text-white sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-[#E5383B] opacity-25 blur-[128px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#14A098] opacity-25 blur-[128px]" />
      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-brand px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
              Nuevo lanzamiento
            </p>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.05] sm:text-5xl">Juegos en vivo que salvan tu reunión.</h2>
            <p className="mt-4 text-lg text-white/65">
              Tú proyectas, todos escanean un código y juegan desde su celular. Para reuniones, capacitaciones y talleres.
              Desde {formatPrecio(getTestPrice(1))} por uso, con demostración gratis.
            </p>
          </div>
          <Link href="/recursos" className="btn-ghost-dark px-6 py-3 text-sm backdrop-blur-md">Ver todos los recursos →</Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {lista.map((t) => {
            const color = colorVivo(marcaDe(t.id, t.name))
            return (
              <Link key={t.id} href={`/tests/${t.id}`} className="group flex flex-col overflow-hidden rounded-[2rem] bg-white/[0.07] ring-1 ring-white/15 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:bg-white/[0.1]">
                <Portada id={t.id} nombre={t.name} className="aspect-[16/10] transition-transform duration-700 group-hover:scale-[1.03]" escala={1.1} />
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color }}>Desde {t.juego!.desde} personas</p>
                  <h3 className="mt-2 text-xl font-semibold leading-tight">{t.juego!.corto}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{t.juego!.promesa}</p>
                  <span className="mt-auto pt-6 text-sm font-semibold">Probar gratis →</span>
                </div>
              </Link>
            )
          })}
          <Link href="/crecimiento" className="group relative flex flex-col overflow-hidden rounded-[2rem] p-8 ring-1 ring-white/20 transition-transform duration-500 hover:-translate-y-1.5" style={{ background: 'linear-gradient(160deg,#43306E,#C8607A 60%,#F3B562)' }}>
            <p className="inline-flex self-start rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ring-1 ring-white/30 backdrop-blur">Gratis</p>
            <h3 className="mt-6 text-3xl font-semibold leading-[1.05]">Declaro con confianza</h3>
            <p className="mt-3 text-base leading-relaxed text-white/85">Una declaración para tu día, inspirada en la Biblia. Elige un área y recibe la tuya.</p>
            <span className="mt-auto pt-8 text-sm font-semibold">Recibir mi declaración →</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
