'use client'

import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from './AuthProvider'
import PricingCards from './PricingCards'
import CouponForm from './CouponForm'
import { CREDIT_PACKS, CONTEXTUAL_PACKS, packSolo } from '@/lib/pricing'
import EnviarInforme from './EnviarInforme'
import { diasDeAcceso, tiempoAbierto } from '@/lib/acceso'
import type { CatalogTest } from '@/lib/catalog'

interface Attempt {
  attempt_id: string
  expires_at: string
}

export default function TestAccess({ test }: { test: CatalogTest }) {
  const { id: testId, name: testName, credits: cost, people } = test
  const esJuego = !!test.juego
  const { user, loading: authLoading, credits, refreshCredits, openAuth } = useAuth()
  const [attempt, setAttempt] = useState<Attempt | null>(null)
  const [checking, setChecking] = useState(true)
  const [redeeming, setRedeeming] = useState(false)
  const [error, setError] = useState('')

  /** Pide el permiso para ver el test en este navegador. La dirección real del
   *  test no viaja hasta aquí: el servidor la guarda y sirve el test él mismo. */
  const pedirPermiso = useCallback(async (attemptId: string) => {
    const { data } = await supabase.auth.getSession()
    const token = data.session?.access_token
    if (!token) return null
    const res = await fetch('/api/abrir', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ attemptId }),
    }).catch(() => null)
    // El servidor puede haber dado más tiempo que las 24 horas de siempre.
    const d = res?.ok ? await res.json().catch(() => null) : null
    return typeof d?.expira === 'string' ? (d.expira as string) : null
  }, [])

  const loadAttempt = useCallback(async () => {
    setChecking(true)
    const { data, error: err } = await supabase.rpc('store_active_attempt', { p_test_id: testId })
    if (err) {
      setError('No pudimos verificar tu acceso. Recarga la página.')
    } else {
      const activo = (data as Attempt[])?.[0] ?? null
      const expira = activo && (await pedirPermiso(activo.attempt_id))
      setAttempt(activo && { ...activo, expires_at: expira ?? activo.expires_at })
    }
    setChecking(false)
  }, [testId, pedirPermiso])

  useEffect(() => {
    if (authLoading) return
    if (!user) {
      setAttempt(null)
      setChecking(false)
      return
    }
    loadAttempt()
  }, [user, authLoading, loadAttempt])

  const start = async () => {
    setRedeeming(true)
    setError('')
    const { data, error: err } = await supabase.rpc('store_redeem_credit', { p_test_id: testId })
    if (err) {
      setError(
        err.message.includes('insufficient_credits')
          ? `Te faltan créditos: este test cuesta ${cost}. Compra un paquete para continuar.`
          : 'No pudimos abrir el test. Intenta de nuevo.'
      )
      await refreshCredits()
    } else {
      const abierto = (data as Attempt[])?.[0] ?? null
      const expira = abierto && (await pedirPermiso(abierto.attempt_id))
      setAttempt(abierto && { ...abierto, expires_at: expira ?? abierto.expires_at })
      await refreshCredits()
    }
    setRedeeming(false)
  }

  // El paquete que calza exacto con este test va primero, y no se ofrece ninguno
  // que no alcance para abrirlo: un paquete de 1 crédito en un test de 2 es una
  // compra que deja a la persona igual de bloqueada que antes.
  const sugerido = CONTEXTUAL_PACKS.filter((p) => p.id === test.suggestedPack)
  // Un especializado se puede comprar solo, sin paquete: va primero y destacado.
  const solo = packSolo(testId)
  const packs = [...(solo ? [solo] : []), ...sugerido, ...CREDIT_PACKS.filter((p) => p.credits >= cost)]

  if (authLoading || (user && checking)) {
    return <div className="h-72 animate-pulse rounded-4xl bg-white shadow-soft ring-1 ring-black/[0.05]" />
  }

  if (attempt) {
    const until = new Date(attempt.expires_at).toLocaleString(
      'es-CO',
      diasDeAcceso(testId) ? { day: 'numeric', month: 'long' } : { weekday: 'short', hour: 'numeric', minute: '2-digit' }
    )
    return (
      <div className="overflow-hidden rounded-4xl bg-white shadow-lift ring-1 ring-black/[0.05]">
        <div className="flex flex-col gap-3 border-b border-black/[0.06] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <p className="text-sm font-semibold">{esJuego ? 'Juego activo' : 'Test en curso'}</p>
            <p className="text-sm text-ink-400">Disponible hasta {until}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {!esJuego && <EnviarInforme intento={attempt.attempt_id} testId={testId} />}
            <a href={`/t/${attempt.attempt_id}`} target="_blank" rel="noopener noreferrer" className="btn-ghost px-4 py-2 text-sm">
              Abrir en pantalla completa ↗
            </a>
          </div>
        </div>
        <iframe src={`/t/${attempt.attempt_id}`} title={testName} className="block h-[80vh] min-h-[640px] w-full bg-ink-100" allow="microphone; camera; fullscreen" />
      </div>
    )
  }

  // Sin cuenta se compra igual: Stripe pide el correo y con él se crea la cuenta al volver.
  // Pedir registro antes de pagar era el paso donde más gente se caía.
  if (!user) {
    return (
      <div className="rounded-4xl bg-ink-100 p-6 sm:p-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Comenzar</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Paga y empieza de una.</h2>
          <p className="mt-3 text-[15px] text-ink-500">
            No necesitas registrarte: pagas, y con el correo de tu pago te creamos la cuenta y se abre {esJuego ? 'el juego' : 'el test'}.
          </p>
        </div>
        <div className="mt-10">
          <PricingCards compact returnTo={`/tests/${testId}`} packs={packs} />
        </div>
        <CouponForm onCanjeado={loadAttempt} testId={testId} />
        <p className="mt-6 text-center text-sm text-ink-500">
          ¿Ya compraste antes?{' '}
          <button type="button" onClick={() => openAuth('login')} className="font-semibold text-brand-deep hover:underline">
            Ingresa con tu correo
          </button>
        </p>
      </div>
    )
  }

  if ((credits ?? 0) >= cost) {
    return (
      <Panel>
        <p className="eyebrow">Listo para comenzar</p>
        <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
          Tienes {credits} {credits === 1 ? 'crédito' : 'créditos'}.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-[15px] text-ink-500">
          Comenzar usa {cost === 1 ? 'un crédito' : `${cost} créditos`} y deja {esJuego ? 'el juego' : 'el test'} abierto durante {tiempoAbierto(testId)}, aunque
          cierres la ventana.
          {people > 1 && ' Alcanza para que respondan las dos personas.'}
        </p>
        <button type="button" onClick={start} disabled={redeeming} className="btn-primary mt-8 px-8 py-4 text-base">
          {redeeming ? 'Abriendo…' : `${esJuego ? 'Activar el juego' : 'Comenzar test'} · ${cost} ${cost === 1 ? 'crédito' : 'créditos'}`}
        </button>
        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
        <CouponForm onCanjeado={loadAttempt} testId={testId} />
      </Panel>
    )
  }

  return (
    <div className="rounded-4xl bg-ink-100 p-6 sm:p-10">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">Elige tus créditos</p>
        <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Un paso para comenzar.</h2>
        <p className="mt-3 text-[15px] text-ink-500">
          {esJuego
            ? 'Un crédito activa el juego completo por 3 días para todo tu grupo. Vuelves aquí justo después de pagar.'
            : cost === 1
            ? 'Cada crédito es un test completo. Vuelves aquí justo después de pagar.'
            : solo
              ? `Cómpralo solo, o con un paquete de créditos que también te sirve para otros tests (este usa ${cost}). Vuelves aquí justo después de pagar.`
              : `Este test cuesta ${cost} créditos: uno por persona. Vuelves aquí justo después de pagar.`}
        </p>
        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
      </div>
      <div className="mt-10">
        <PricingCards compact returnTo={`/tests/${testId}`} packs={packs} />
      </div>
      <CouponForm onCanjeado={loadAttempt} testId={testId} />
    </div>
  )
}

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-4xl bg-white px-6 py-16 text-center shadow-soft ring-1 ring-black/[0.05] sm:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-72 w-[70%] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />
      <div className="relative">{children}</div>
    </div>
  )
}
