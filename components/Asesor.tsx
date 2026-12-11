'use client'

import Link from 'next/link'
import { Fragment, useEffect, useRef, useState } from 'react'

type Mensaje = { role: 'user' | 'assistant'; content: string }

const SALUDO = 'Hola, soy el asesor de Hostify. Cuéntame qué quieres entender y te digo qué test te sirve.'
const ATAJOS = ['Algo para mi pareja', 'Quiero entender a mi hijo', 'Para mi equipo de trabajo', 'Quiero conocerme mejor']

/** Convierte las rutas de la tienda (/tests/disc, /pareja…) en enlaces. */
function ConEnlaces({ texto }: { texto: string }) {
  const partes = texto.split(/(\/(?:tests\/[a-z0-9-]+|pareja|familia|profesionales|precios|tests))(?=[\s.,;:)!?]|$)/g)
  return (
    <>
      {partes.map((p, i) =>
        i % 2 === 1 ? (
          <Link key={i} href={p} className="font-semibold text-brand-deep underline underline-offset-2">
            {p.startsWith('/tests/') ? 'Ver el test →' : `Ir a ${p.slice(1)} →`}
          </Link>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  )
}

export default function Asesor() {
  const [activo, setActivo] = useState(false)
  const [abierto, setAbierto] = useState(false)
  const [mensajes, setMensajes] = useState<Mensaje[]>([])
  const [texto, setTexto] = useState('')
  const [pensando, setPensando] = useState(false)
  const fin = useRef<HTMLDivElement>(null)

  // Solo aparece si el asesor está encendido en el servidor.
  useEffect(() => {
    fetch('/api/asesor')
      .then((r) => r.json())
      .then((d) => setActivo(Boolean(d?.activo)))
      .catch(() => setActivo(false))
  }, [])

  useEffect(() => {
    fin.current?.scrollIntoView({ behavior: 'smooth' })
  }, [mensajes, pensando])

  const enviar = async (contenido: string) => {
    const limpio = contenido.trim()
    if (!limpio || pensando) return
    const nuevos: Mensaje[] = [...mensajes, { role: 'user', content: limpio }]
    setMensajes(nuevos)
    setTexto('')
    setPensando(true)
    try {
      const r = await fetch('/api/asesor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mensajes: nuevos }),
      })
      const d = await r.json().catch(() => ({}))
      const respuesta =
        d?.texto ??
        (r.status === 429
          ? 'Vamos muy rápido. Espera un minuto y me vuelves a escribir.'
          : 'Ahora no pude responder. Escríbenos por WhatsApp y te ayudamos.')
      setMensajes([...nuevos, { role: 'assistant', content: respuesta }])
    } catch {
      setMensajes([...nuevos, { role: 'assistant', content: 'Se cortó la conexión. Inténtalo de nuevo en un momento.' }])
    } finally {
      setPensando(false)
    }
  }

  if (!activo) return null

  return (
    <>
      {!abierto && (
        <button
          onClick={() => setAbierto(true)}
          className="fixed bottom-24 left-5 z-40 flex items-center gap-2 rounded-full bg-ink-900 py-3 pl-3.5 pr-4 text-sm font-semibold text-white shadow-lift ring-1 ring-white/10 transition hover:-translate-y-0.5 sm:bottom-7 sm:left-7"
          aria-label="Abrir el asesor de tests"
        >
          <span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs">✦</span>
          ¿Qué test me sirve?
        </button>
      )}

      {abierto && (
        <div
          role="dialog"
          aria-label="Asesor de Hostify Tests"
          className="fixed inset-x-3 bottom-3 z-50 flex max-h-[80vh] flex-col overflow-hidden rounded-3xl bg-white shadow-[0_24px_80px_-12px_rgba(0,0,0,0.35)] ring-1 ring-black/10 sm:inset-x-auto sm:bottom-7 sm:left-7 sm:w-[380px]"
        >
          <div className="flex items-center justify-between bg-ink-900 px-5 py-4 text-white">
            <div>
              <p className="text-sm font-semibold">Asesor de Hostify</p>
              <p className="text-xs text-white/55">Te ayuda a elegir tu test</p>
            </div>
            <button onClick={() => setAbierto(false)} className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Cerrar">
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-[15px] leading-relaxed">
            <p className="max-w-[88%] rounded-2xl rounded-tl-md bg-ink-100 px-4 py-2.5">{SALUDO}</p>
            {mensajes.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {ATAJOS.map((a) => (
                  <button key={a} onClick={() => enviar(a)} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium ring-1 ring-black/10 hover:ring-black/25">
                    {a}
                  </button>
                ))}
              </div>
            )}
            {mensajes.map((m, i) =>
              m.role === 'user' ? (
                <p key={i} className="ml-auto max-w-[85%] whitespace-pre-line rounded-2xl rounded-tr-md bg-brand px-4 py-2.5 text-white">
                  {m.content}
                </p>
              ) : (
                <p key={i} className="max-w-[88%] whitespace-pre-line rounded-2xl rounded-tl-md bg-ink-100 px-4 py-2.5">
                  <ConEnlaces texto={m.content} />
                </p>
              ),
            )}
            {pensando && <p className="w-16 animate-pulse rounded-2xl bg-ink-100 px-4 py-2.5 text-center tracking-widest">···</p>}
            <div ref={fin} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              enviar(texto)
            }}
            className="flex gap-2 border-t border-black/[0.06] p-3"
          >
            <input
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              maxLength={800}
              placeholder="Escribe tu pregunta…"
              className="min-w-0 flex-1 rounded-full bg-ink-100 px-4 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-brand/40"
            />
            <button type="submit" disabled={pensando || !texto.trim()} className="btn-primary px-4 py-2.5 text-sm disabled:opacity-40">
              Enviar
            </button>
          </form>
          <p className="px-4 pb-3 text-center text-[11px] text-ink-400">Respuestas generadas con IA. No es un diagnóstico.</p>
        </div>
      )}
    </>
  )
}
