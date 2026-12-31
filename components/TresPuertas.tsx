import Link from 'next/link'
import { TONOS } from '@/lib/tonos'
import { publicados } from '@/lib/catalog'
import { getPublico } from '@/lib/publicos'
import Portada from './Portada'

/** Tres entradas claras según para quién es el test. Quien llega a la tienda
 *  no tiene que leer todo el catálogo para saber por dónde empezar. */
const PUERTAS = [
  {
    id: 'pareja' as const,
    href: '/pareja',
    tono: TONOS.amor,
    etiqueta: 'Para parejas',
    titulo: 'Entiendan por qué chocan',
    texto: 'Lenguajes del amor, apego e intimidad. Resultado de cada uno y una lectura de pareja.',
  },
  {
    id: 'familia' as const,
    href: '/familia',
    tono: TONOS.familia,
    etiqueta: 'Para la familia',
    titulo: 'Conecta con tus hijos',
    texto: 'Temperamento, lenguaje del amor e inteligencias de tu hijo, y tu forma de criar.',
  },
  {
    id: 'profesionales' as const,
    href: '/profesionales',
    tono: TONOS.liderazgo,
    etiqueta: 'Para profesionales y equipos',
    titulo: 'Lidera, vende y habla mejor',
    texto: 'Oratoria, liderazgo, ventas y perfiles de equipo. Con precios por volumen para empresas.',
  },
]

export default function TresPuertas() {
  const hoy = publicados()
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {PUERTAS.map((p) => {
        // Solo cuentan los tests que ya se pueden hacer.
        const tests = getPublico(p.id).tests.map((id) => hoy.find((t) => t.id === id)).filter((t): t is NonNullable<typeof t> => !!t)
        const portada = tests[0]
        return (
          <Link
            key={p.href}
            href={p.href}
            className="group relative flex flex-col overflow-hidden rounded-4xl shadow-soft ring-1 ring-black/[0.05] transition duration-300 hover:-translate-y-1 hover:shadow-lift"
            style={{ background: p.tono.suave }}
          >
            {/* La imagen llena la tarjeta de borde a borde. */}
            {portada && <Portada id={portada.id} nombre={portada.name} className="aspect-[4/3] transition-transform duration-700 group-hover:scale-[1.04]" escala={0.9} />}
            {/* Luz ambiental con el color de la familia. */}
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full opacity-50 blur-3xl" style={{ background: p.tono.c }} />
            {/* Vidrio claro que flota sobre la imagen; el numero va primero. */}
            <div className="relative mx-2 -mt-16 mb-2 flex flex-1 flex-col rounded-3xl bg-white/75 p-6 ring-1 ring-white/80 backdrop-blur-xl">
              <p className="flex items-baseline gap-2">
                <span className="font-display text-6xl font-semibold leading-none tracking-tightest" style={{ color: p.tono.texto }}>{tests.length}</span>
                <span className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: p.tono.texto }}>tests</span>
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: p.tono.texto }}>{p.etiqueta}</p>
              <h3 className="mt-2 text-2xl font-semibold leading-tight">{p.titulo}</h3>
              <p className="mt-2 flex-1 text-base leading-relaxed text-ink-500">{p.texto}</p>
              <span className="mt-6 text-base font-semibold" style={{ color: p.tono.texto }}>
                Ver los tests <span className="inline-block transition group-hover:translate-x-1">→</span>
              </span>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
