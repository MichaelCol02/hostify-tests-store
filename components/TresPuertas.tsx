import Link from 'next/link'
import { TONOS } from '@/lib/tonos'

/** Tres entradas claras según para quién es el test. Quien llega a la tienda
 *  no tiene que leer todo el catálogo para saber por dónde empezar. */
const PUERTAS = [
  {
    href: '/pareja',
    tono: TONOS.amor,
    etiqueta: 'Para parejas',
    titulo: 'Entiendan por qué chocan',
    texto: 'Lenguajes del amor, apego e intimidad. Resultado de cada uno y una lectura de pareja.',
    icono: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z',
  },
  {
    href: '/familia',
    tono: TONOS.familia,
    etiqueta: 'Para la familia',
    titulo: 'Conecta con tus hijos',
    texto: 'Temperamento, lenguaje del amor e inteligencias de tu hijo, y tu forma de criar.',
    icono: 'M4 20v-1a5 5 0 0 1 10 0v1M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 9v-1a4 4 0 0 0-3-3.9M15 5.2a3 3 0 0 1 0 5.6',
  },
  {
    href: '/profesionales',
    tono: TONOS.liderazgo,
    etiqueta: 'Para profesionales y equipos',
    titulo: 'Lidera, vende y habla mejor',
    texto: 'Oratoria, liderazgo, ventas y perfiles de equipo. Con precios por volumen para empresas.',
    icono: 'M4 19h16M6 16V9m6 7V5m6 11v-4',
  },
]

export default function TresPuertas() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {PUERTAS.map((p) => (
        <Link
          key={p.href}
          href={p.href}
          className="group relative flex flex-col overflow-hidden rounded-4xl bg-white p-7 shadow-soft ring-1 ring-black/[0.05] transition duration-300 hover:-translate-y-1 hover:shadow-lift"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-60 blur-2xl transition group-hover:opacity-90" style={{ background: p.tono.suave }} />
          <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: p.tono.suave }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d={p.icono} stroke={p.tono.c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <p className="relative mt-6 text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: p.tono.texto }}>
            {p.etiqueta}
          </p>
          <h3 className="relative mt-2 text-2xl font-semibold leading-tight">{p.titulo}</h3>
          <p className="relative mt-2 flex-1 text-[15px] leading-relaxed text-ink-500">{p.texto}</p>
          <span className="relative mt-6 text-sm font-semibold" style={{ color: p.tono.texto }}>
            Ver los tests <span className="inline-block transition group-hover:translate-x-1">→</span>
          </span>
        </Link>
      ))}
    </div>
  )
}
