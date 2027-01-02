'use client'

import { useState } from 'react'

/** La demostración del juego, dentro de la ficha. No carga nada hasta que la
 *  persona la pide: así la página abre rápido y el juego no suena solo. */
export default function JuegoDemo({ url, nombre, limite, color }: { url: string; nombre: string; limite: string; color: string }) {
  const [abierta, setAbierta] = useState(false)
  return (
    <div className="overflow-hidden rounded-[2rem] bg-ink-900 shadow-lift ring-1 ring-black/10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: color }} />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: color }} />
          </span>
          <p className="text-sm font-semibold text-white">Demostración de {nombre}</p>
          <p className="hidden text-sm text-white/50 sm:block">{limite}</p>
        </div>
        <a href={url} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/15">
          Abrir en pantalla completa ↗
        </a>
      </div>
      {abierta ? (
        <iframe src={url} title={`Demostración de ${nombre}`} className="block h-[80vh] min-h-[640px] w-full bg-black" allow="fullscreen; autoplay" />
      ) : (
        <button
          type="button"
          onClick={() => setAbierta(true)}
          className="group relative grid h-[28rem] w-full place-items-center overflow-hidden text-white"
          aria-label={`Ver la demostración de ${nombre}`}
        >
          <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[96px] transition-opacity duration-500 group-hover:opacity-60" style={{ background: color }} />
          <span className="relative flex flex-col items-center gap-6 px-6 text-center">
            <span className="grid h-24 w-24 place-items-center rounded-full bg-white text-3xl text-ink shadow-lift transition-transform duration-300 group-hover:scale-110" aria-hidden="true">▶</span>
            <span className="text-3xl font-semibold leading-tight sm:text-4xl">Pruébalo aquí mismo</span>
            <span className="max-w-md text-base text-white/65">
              Se abre el juego de verdad. Crea una sala, escanea el código con tu celular y juega: {limite.toLowerCase()}.
            </span>
          </span>
        </button>
      )}
    </div>
  )
}
