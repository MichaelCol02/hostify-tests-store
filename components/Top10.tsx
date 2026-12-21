import Link from 'next/link'
import Image from 'next/image'
import { publicados } from '@/lib/catalog'
import { formatPrecio, getTestPrice } from '@/lib/pricing'
import { tonoDe } from '@/lib/tonos'
import { MIN_PERSONAS, SELECCION, type DatoReal } from '@/lib/seleccion'
import Portada from './Portada'

/** Top 10 · Selección de Michael. Dice lo que es: su recomendación personal.
 *  Encima se suman, solo si existen, datos reales: estrellas y «de los más hechos». */
export default function Top10({ datos = {} }: { datos?: Record<string, DatoReal> }) {
  const catalogo = publicados()
  const lista = SELECCION.map((s) => ({ ...s, test: catalogo.find((t) => t.id === s.id) })).filter(
    (s): s is typeof s & { test: NonNullable<typeof s.test> } => !!s.test,
  )
  const masHecho = Object.entries(datos)
    .filter(([, d]) => d.personas >= MIN_PERSONAS)
    .sort((a, b) => b[1].personas - a[1].personas)
    .map(([id]) => id)

  const [uno, ...resto] = lista
  if (!uno) return null

  return (
    <div className="overflow-hidden rounded-[2.5rem] bg-ink-900 text-white shadow-lift">
      <div className="relative px-6 pb-4 pt-10 sm:px-12 sm:pt-14">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-brand/25 blur-3xl" />
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Top 10 · Selección de Michael</p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.04] text-white sm:text-5xl">Si solo vas a hacer uno, empieza por aquí.</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/60 sm:text-base">
              Mi recomendación personal, después de años trabajando con personas, parejas y equipos. Elegidos por lo que más
              le ha servido a la gente, no por lo que más se vende.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-white/15">
              <Image src="/michael-colmenares.jpg" alt="Michael Colmenares" fill sizes="56px" className="object-cover object-[50%_20%]" />
            </div>
            <div className="text-sm leading-tight">
              <p className="font-semibold">Michael Colmenares</p>
              <p className="text-white/50">Comunicador y life coach</p>
            </div>
          </div>
        </div>
      </div>

      {/* El número 1, grande */}
      <Link
        href={`/tests/${uno.test.id}`}
        className="group relative mx-3 mt-6 grid overflow-hidden rounded-[2rem] bg-white/[0.04] ring-1 ring-white/10 transition hover:bg-white/[0.07] sm:mx-6 md:grid-cols-[1.1fr,1fr]"
      >
        <div className="relative">
          <Portada id={uno.test.id} nombre={uno.test.name} className="aspect-[16/10] h-full transition-transform duration-700 group-hover:scale-[1.03]" />
          <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">N.º 1</span>
        </div>
        <div className="flex flex-col justify-center p-7 sm:p-10">
          <Insignias id={uno.test.id} datos={datos} masHecho={masHecho} />
          <h3 className="mt-3 text-3xl font-semibold leading-tight text-white">{uno.test.name}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-white/70 sm:text-base">“{uno.porque}”</p>
          <p className="mt-6 flex items-center justify-between text-sm text-white/50">
            <span>
              {uno.test.duration} · <span className="font-semibold text-white">{formatPrecio(getTestPrice(uno.test.credits))}</span>
            </span>
            <span className="font-semibold text-brand transition group-hover:translate-x-1">Ver el test →</span>
          </p>
        </div>
      </Link>

      {/* Del 2 al 10, en lista */}
      <ol className="grid gap-x-8 px-3 pb-8 pt-4 sm:px-6 md:grid-flow-col md:grid-cols-2 md:grid-rows-5">
        {resto.map((s, i) => {
          const tono = tonoDe(s.test.id)
          return (
            <li key={s.id}>
              <Link
                href={`/tests/${s.test.id}`}
                className="group flex items-center gap-4 rounded-3xl p-3 transition hover:bg-white/[0.06] sm:gap-5"
              >
                <span className="w-9 shrink-0 text-right font-display text-3xl font-bold tabular-nums text-white/25 transition group-hover:text-white/60 sm:w-11 sm:text-4xl">
                  {i + 2}
                </span>
                <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-2xl ring-1 ring-white/10 sm:h-[4.5rem] sm:w-28">
                  <Portada id={s.test.id} nombre={s.test.name} escala={0.62} className="h-full w-full" />
                </div>
                <div className="min-w-0 flex-1">
                  <Insignias id={s.test.id} datos={datos} masHecho={masHecho} chico />
                  <p className="truncate text-[15px] font-semibold leading-snug sm:text-base">{s.test.name}</p>
                  <p className="line-clamp-2 text-[13px] leading-snug text-white/50">{s.porque}</p>
                </div>
                <span className="hidden shrink-0 text-sm font-semibold sm:block" style={{ color: tono.c }} aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function Insignias({ id, datos, masHecho, chico }: { id: string; datos: Record<string, DatoReal>; masHecho: string[]; chico?: boolean }) {
  const d = datos[id]
  const puesto = masHecho.indexOf(id)
  if (!d?.estrellas && puesto < 0) return chico ? null : <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/40">Recomendado</span>
  return (
    <span className={`flex flex-wrap items-center gap-2 ${chico ? 'mb-0.5 text-[11px]' : 'text-xs'}`}>
      {puesto === 0 && <span className="rounded-full bg-brand px-2 py-0.5 font-bold text-white">El más hecho</span>}
      {puesto > 0 && <span className="rounded-full bg-white/10 px-2 py-0.5 font-semibold text-white/80">De los más hechos</span>}
      {d?.estrellas && (
        <span className="font-semibold text-[#F5C451]">
          ★ {d.estrellas.toFixed(1)} <span className="font-normal text-white/40">({d.calificaciones})</span>
        </span>
      )}
    </span>
  )
}
