'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'

interface AreaVista {
  id: string
  nombre: string
  detalle: string
  colores: [string, string, string]
  tests: { id: string; nombre: string }[]
}
interface Declaracion { titulo: string; texto: string; pasaje: string; traduccion: string }

const INICIO: [string, string, string] = ['#F3B562', '#C8607A', '#43306E']

/** Paisaje dibujado con los colores del área: no descarga ninguna foto. */
function Paisaje({ colores }: { colores: [string, string, string] }) {
  const [cielo, medio, suelo] = colores
  return (
    <svg aria-hidden="true" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={suelo} />
          <stop offset=".55" stopColor={medio} />
          <stop offset="1" stopColor={cielo} />
        </linearGradient>
        <radialGradient id="halo">
          <stop offset="0" stopColor="#FFF1D6" stopOpacity=".7" />
          <stop offset="1" stopColor="#FFF1D6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#cielo)" />
      <circle cx="860" cy="470" r="280" fill="url(#halo)" />
      <circle cx="860" cy="470" r="64" fill="#FFF1D6" />
      <path d="M0 640 190 520 330 590 560 400 740 560 900 480 1200 620V800H0Z" fill={suelo} opacity=".65" />
      <path d="M0 720Q300 610 620 690T1200 670V800H0Z" fill="#12101F" opacity=".75" />
    </svg>
  )
}

export default function Crecimiento({ areas, declaro }: { areas: AreaVista[]; declaro: string }) {
  const [area, setArea] = useState<AreaVista | null>(null)
  const [dicha, setDicha] = useState<Declaracion | null>(null)
  const [estado, setEstado] = useState<'' | 'buscando' | 'error'>('')
  const [aviso, setAviso] = useState('')
  const vistas = useRef<Record<string, number[]>>({})
  const arriba = useRef<HTMLDivElement>(null)

  async function sacar(a: AreaVista) {
    setArea(a)
    setAviso('')
    setEstado('buscando')
    arriba.current?.scrollIntoView({ block: 'start' })
    try {
      // Las declaraciones se descargan solo cuando alguien pide la primera.
      const todas = (await import('@/lib/declaraciones.json')).default as unknown as Record<string, string[][]>
      const lista = todas[a.id]
      // No se repite ninguna del área hasta que salgan todas.
      let usadas = vistas.current[a.id] ?? []
      if (usadas.length >= lista.length) usadas = usadas.slice(-1)
      const libres = lista.map((_, i) => i).filter((i) => !usadas.includes(i))
      const i = libres[Math.floor(Math.random() * libres.length)]
      vistas.current[a.id] = [...usadas, i]
      const [titulo, texto, pasaje, traduccion] = lista[i]
      setDicha({ titulo, texto, pasaje, traduccion })
      setEstado('')
    } catch {
      setEstado('error')
    }
  }

  async function compartir() {
    if (!dicha) return
    const texto = `${dicha.texto}${dicha.pasaje ? `\n\nInspirada en ${dicha.pasaje}` : ''}\n\nDeclaro con confianza`
    try {
      if (navigator.share) return await navigator.share({ text: texto, url: window.location.href })
      await navigator.clipboard.writeText(texto)
      setAviso('Copiada. Pégala donde quieras.')
    } catch (error) {
      if ((error as Error).name !== 'AbortError') setAviso('No se pudo compartir desde este navegador.')
    }
  }

  return (
    <>
      <section ref={arriba} className="relative isolate flex min-h-[calc(100svh-8rem)] scroll-mt-16 items-end overflow-hidden bg-ink-900 pb-16 pt-24 text-white">
        <Paisaje colores={area?.colores ?? INICIO} />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/50" />
        <div className="container-x relative w-full" aria-live="polite">
          {!dicha || estado === 'error' ? (
            <>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/90">Zona de crecimiento · gratis</p>
              <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-[1.02] text-white sm:text-7xl">¿Qué palabra necesitas hoy?</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">
                {estado === 'error'
                  ? 'No pude traer tu declaración. Revisa tu conexión y vuelve a tocar un área.'
                  : 'Elige un área de tu vida y recibe una declaración inspirada en la Biblia para decirla en voz alta. Sin registro.'}
              </p>
              <button type="button" disabled={estado === 'buscando'} onClick={() => sacar(areas[Math.floor(Math.random() * areas.length)])} className="btn mt-8 bg-white px-8 py-4 text-ink hover:-translate-y-0.5">
                Sorpréndeme
              </button>
            </>
          ) : (
            <div key={dicha.titulo} className="max-w-3xl motion-safe:animate-fade-up">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/90">{area?.nombre}</p>
              <h1 className="mt-4 text-5xl font-semibold leading-[1.02] text-white sm:text-7xl">{dicha.titulo}</h1>
              <div className="mt-8 rounded-4xl bg-black/35 p-6 ring-1 ring-white/25 backdrop-blur-xl sm:p-8">
                <p className="text-lg leading-relaxed sm:text-2xl sm:leading-snug">{dicha.texto}</p>
                {dicha.pasaje && <p className="mt-4 text-sm text-white/80">Inspirada en {dicha.pasaje}{dicha.traduccion && ` · ${dicha.traduccion}`}</p>}
                <div className="mt-6 flex flex-wrap gap-2">
                  <button type="button" disabled={estado === 'buscando'} onClick={() => area && sacar(area)} className="btn bg-white text-ink">Sacar otra</button>
                  <button type="button" onClick={compartir} className="btn-ghost-dark">Compartir</button>
                </div>
                <p role="status" className="mt-4 text-sm text-white/80 empty:hidden">{aviso}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {dicha && area && area.tests.length > 0 && (
        <section className="container-x pt-16">
          <h2 className="text-2xl font-semibold">Para profundizar en {area.nombre.toLowerCase()}</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {area.tests.map((t) => (
              <li key={t.id}>
                <Link href={`/tests/${t.id}`} className="card vida-sube flex h-full items-center justify-between gap-4 p-6 font-semibold">
                  {t.nombre}
                  <span className="shrink-0 text-sm text-brand-deep">Ver el test</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="relative overflow-hidden py-16 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full opacity-25 blur-[128px]" style={{ background: INICIO[0] }} />
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-8 h-96 w-96 rounded-full opacity-25 blur-[128px]" style={{ background: INICIO[1] }} />
        <div className="container-x relative">
          <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">Elige un área de tu vida</h2>
          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {areas.map((a) => (
              <li key={a.id}>
                <button
                  type="button"
                  aria-pressed={area?.id === a.id}
                  onClick={() => sacar(a)}
                  className="vida-sube flex h-full min-h-32 w-full flex-col justify-end rounded-3xl p-4 text-left text-white shadow-soft aria-pressed:ring-4 aria-pressed:ring-brand sm:p-6"
                  style={{ background: `linear-gradient(rgba(0,0,0,.12), rgba(0,0,0,.42)), linear-gradient(150deg, ${a.colores.join(', ')})` }}
                >
                  <span className="font-display text-lg font-semibold leading-tight">{a.nombre}</span>
                  <span className="mt-1 text-sm leading-snug text-white/95">{a.detalle}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink-500">
            Son declaraciones de fe de Declaro con confianza, de Michael Colmenares. Están escritas con palabras propias a partir del pasaje
            indicado; no son citas textuales ni reemplazan la ayuda de un profesional.
          </p>
          {declaro && (
            <a href={declaro} target="_blank" rel="noopener noreferrer" className="btn-dark mt-6">Abrir la app Declaro con confianza</a>
          )}
        </div>
      </section>
    </>
  )
}
