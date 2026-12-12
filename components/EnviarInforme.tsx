'use client'

import { useState } from 'react'
import { CLAVES_PUBLICAS } from '@/lib/claves-tests'

/** La persona decide enviarle su resultado a Michael. Nada sale sin este clic. */
export default function EnviarInforme({ intento, testId }: { intento: string; testId: string }) {
  const [estado, setEstado] = useState<'inicial' | 'confirmar' | 'enviando' | 'listo' | 'vacio' | 'error'>('inicial')
  const prefijo = CLAVES_PUBLICAS[testId]
  if (!prefijo) return null

  const enviar = async () => {
    const datos: Record<string, string> = {}
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i)
        if (k && k.startsWith(prefijo)) datos[k] = localStorage.getItem(k) ?? ''
      }
    } catch {}
    if (!Object.keys(datos).length) return setEstado('vacio')
    setEstado('enviando')
    try {
      const res = await fetch('/api/informe/enviar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ intento, estado: datos }),
      })
      setEstado(res.ok ? 'listo' : 'error')
    } catch {
      setEstado('error')
    }
  }

  if (estado === 'listo') return <span className="text-sm font-semibold text-emerald-600">✓ Informe enviado a Michael</span>
  if (estado === 'confirmar' || estado === 'enviando') {
    return (
      <span className="flex flex-wrap items-center gap-2 text-sm text-ink-500">
        Se enviará tu resultado de este test a Michael Colmenares.
        <button type="button" onClick={enviar} disabled={estado === 'enviando'} className="btn-primary px-4 py-2 text-sm">
          {estado === 'enviando' ? 'Enviando…' : 'Sí, enviar'}
        </button>
        <button type="button" onClick={() => setEstado('inicial')} className="text-ink-400 hover:underline">
          Cancelar
        </button>
      </span>
    )
  }
  return (
    <span className="flex items-center gap-2">
      {estado === 'vacio' && <span className="text-sm text-ink-400">Termina el test primero.</span>}
      {estado === 'error' && <span className="text-sm text-red-600">No se pudo enviar. Intenta otra vez.</span>}
      <button type="button" onClick={() => setEstado('confirmar')} className="btn-dark px-4 py-2 text-sm">
        Enviar mi informe a Michael
      </button>
    </span>
  )
}
