'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from './AuthProvider'

const MENSAJES: Record<string, string> = {
  cupon_no_valido: 'Ese código no existe, ya se usó o venció.',
  correo_invalido: 'Escribe un correo válido para enviarte el acceso.',
  codigo_invalido: 'Escribe el código del cupón.',
  cuenta_existente: 'Ese correo ya tiene cuenta. Ingresa y canjea el cupón desde ahí; tu código sigue sin usarse.',
}

export default function CouponForm({ onCanjeado, testId }: { onCanjeado?: () => void; testId?: string }) {
  const { user, refreshCredits, openAuth } = useAuth()
  const [abierto, setAbierto] = useState(false)
  const [codigo, setCodigo] = useState('')
  const [correo, setCorreo] = useState('')
  const [estado, setEstado] = useState<'inicial' | 'enviando' | 'listo'>('inicial')
  const [error, setError] = useState('')
  const [debeIngresar, setDebeIngresar] = useState(false)

  const canjear = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setDebeIngresar(false)
    setEstado('enviando')
    try {
      const { data } = await supabase.auth.getSession()
      const token = data.session?.access_token
      const res = await fetch('/api/cupon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify({ code: codigo, email: correo, testId }),
      })
      const json = await res.json().catch(() => ({}))

      if (!res.ok) {
        setError(
          json.error === 'cupon_otro_test'
            ? `Este código es solo para «${json.testName}». Canjéalo en la página de ese test.`
            : MENSAJES[json.error] || 'No pudimos canjear el cupón. Intenta de nuevo.'
        )
        setDebeIngresar(json.error === 'cuenta_existente')
        setEstado('inicial')
        return
      }

      if (json.token_hash) {
        await supabase.auth.verifyOtp({ token_hash: json.token_hash, type: 'email' })
      }
      await refreshCredits()
      setEstado('listo')
      onCanjeado?.()
    } catch {
      setError('No pudimos conectar. Revisa tu conexión e intenta de nuevo.')
      setEstado('inicial')
    }
  }

  if (estado === 'listo') {
    return (
      <p className="mx-auto mt-6 max-w-md rounded-2xl bg-brand-soft px-4 py-3 text-center text-sm text-brand-deep">
        ¡Cupón aplicado! Ya puedes comenzar el test.
      </p>
    )
  }

  if (!abierto) {
    return (
      <div className="mx-auto mt-6 max-w-md">
        <button
          type="button"
          onClick={() => setAbierto(true)}
          className="flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-brand bg-brand-soft px-5 py-4 text-base font-semibold text-brand-deep transition hover:border-solid hover:shadow-md"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 9V6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a3 3 0 0 0 0 6v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a3 3 0 0 0 0-6Z" />
            <path d="M14 5v14" strokeDasharray="2 3" />
          </svg>
          ¿Tienes un código? Canjéalo aquí
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={canjear} className="mx-auto mt-6 max-w-md rounded-2xl border-2 border-brand bg-brand-soft p-4">
      <p className="mb-3 text-sm font-semibold text-brand-deep">Escribe tu código de canje</p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value.toUpperCase())}
          className="field flex-1 uppercase"
          placeholder="Tu código"
          autoFocus
          autoCapitalize="characters"
          required
        />
        {!user && (
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            className="field flex-1"
            placeholder="Tu correo"
            autoComplete="email"
            required
          />
        )}
        <button type="submit" disabled={estado === 'enviando'} className="btn-dark shrink-0 px-5 py-3 text-sm">
          {estado === 'enviando' ? 'Canjeando…' : 'Canjear'}
        </button>
      </div>
      {!user && <p className="mt-2 text-xs text-ink-400">Usamos tu correo para guardar el test; no tienes que crear contraseña.</p>}
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      {debeIngresar && !user && (
        <button type="button" onClick={() => openAuth('login')} className="mt-2 text-sm font-semibold text-brand-deep hover:underline">
          Ingresar a mi cuenta
        </button>
      )}
    </form>
  )
}
