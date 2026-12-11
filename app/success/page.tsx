'use client'

import Link from 'next/link'
import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useAuth } from '@/components/AuthProvider'
import { supabase } from '@/lib/supabase'
import MisCodigosPase from '@/components/MisCodigosPase'
import { registrarCompra } from '@/components/Medicion'

function SuccessContent() {
  const params = useSearchParams()
  const sessionId = params.get('session_id')
  const referencia = params.get('ref')   // compras con Wompi
  const idTransaccion = params.get('id') // lo agrega Wompi al devolver a la persona
  const nextParam = params.get('next') || '/tests'
  const next = nextParam.startsWith('/') && !nextParam.startsWith('//') ? nextParam : '/tests'
  const { user, loading, credits, refreshCredits, openAuth } = useAuth()
  const [requiereIngreso, setRequiereIngreso] = useState(false)
  const [added, setAdded] = useState<number | null>(null)
  const [timedOut, setTimedOut] = useState(false)
  // Con Stripe no hay nada que confirmar, así que arranca lista.
  const [confirmada, setConfirmada] = useState(!idTransaccion)

  // No esperamos a que Wompi avise: al regresar del pago le preguntamos por la
  // transacción. Si ya avisó, esto no hace nada; si su aviso falló, rescata la compra.
  useEffect(() => {
    if (!idTransaccion) return
    let cancelado = false
    fetch('/api/wompi/confirmar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: idTransaccion }),
    })
      .catch(() => {
        // El sondeo y el aviso de Wompi siguen siendo caminos válidos.
      })
      .finally(() => {
        if (!cancelado) setConfirmada(true)
      })
    return () => {
      cancelado = true
    }
  }, [idTransaccion])

  // Quien compró sin cuenta vuelve de Stripe sin sesión: el enlace de regreso sirve una
  // sola vez para abrirla, y a partir de ahí entra como cualquier otra persona.
  useEffect(() => {
    if (!confirmada || loading || user || (!sessionId && !referencia)) return
    let cancelado = false
    const entrar = async () => {
      try {
        const res = await fetch('/api/claim', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(referencia ? { reference: referencia } : { session_id: sessionId }),
        })
        const json = await res.json().catch(() => ({}))
        if (cancelado || !res.ok) return
        if (json.requiere_ingreso) {
          setRequiereIngreso(true)
          return
        }
        if (!json.token_hash) return
        await supabase.auth.verifyOtp({ token_hash: json.token_hash, type: 'email' })
      } catch {
        // Si falla, la persona ve el aviso de abajo y puede entrar con su correo.
      }
    }
    entrar()
    return () => {
      cancelado = true
    }
  }, [confirmada, loading, user, sessionId, referencia])

  // The webhook usually lands within a few seconds; poll for this session's credit grant.
  useEffect(() => {
    if (loading || !user || (!sessionId && !referencia)) return
    let cancelled = false
    let tries = 0
    const poll = async () => {
      const { data } = await supabase
        .from('credit_transactions')
        .select('delta')
        .eq(referencia ? 'wompi_reference' : 'stripe_session_id', referencia || sessionId)
        .maybeSingle()
      if (cancelled) return
      if (data) {
        setAdded(data.delta)
        registrarCompra(referencia || sessionId || '', data.delta)
        refreshCredits()
        return
      }
      tries += 1
      if (tries >= 15) {
        setTimedOut(true)
        return
      }
      setTimeout(poll, 2000)
    }
    poll()
    return () => {
      cancelled = true
    }
  }, [loading, user, sessionId, referencia, refreshCredits])

  const confirmed = added !== null
  const esPase = !!referencia && referencia.startsWith('HT-PASE-')

  // El pago ya quedó abonado a una cuenta que existía: entrar exige su contraseña o su correo.
  if (requiereIngreso && !user) {
    return (
      <div className="relative mx-auto max-w-2xl overflow-hidden rounded-[2.5rem] bg-white px-6 py-16 text-center shadow-lift ring-1 ring-black/[0.05] sm:px-12 sm:py-20">
        <h1 className="text-4xl font-semibold tracking-tightest sm:text-5xl">Pago recibido.</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-ink-500">
          Ese correo ya tenía cuenta y tu compra quedó en ella. Ingresa para usarla: si no recuerdas tu contraseña, te
          enviamos un enlace al correo.
        </p>
        <button type="button" onClick={() => openAuth('login')} className="btn-primary mt-10 px-7 py-3.5">
          Ingresar
        </button>
      </div>
    )
  }

  return (
    <div className={`relative mx-auto ${esPase ? 'max-w-4xl' : 'max-w-2xl'} overflow-hidden rounded-[2.5rem] bg-white px-6 py-16 text-center shadow-lift ring-1 ring-black/[0.05] sm:px-12 sm:py-20`}>
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[80%] -translate-x-1/2 rounded-full bg-brand/20 blur-3xl" />
      <div className="relative">
        <div className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full ${confirmed ? 'bg-gradient-to-b from-brand to-brand-deep shadow-glow' : 'bg-ink-100'}`}>
          {confirmed ? (
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-ink-300 border-t-brand" aria-hidden="true" />
          )}
        </div>

        <h1 className="mt-8 text-4xl font-semibold tracking-tightest sm:text-5xl">
          {confirmed ? (esPase ? '¡Tu pase total está listo!' : '¡Pago confirmado!') : timedOut ? 'Pago recibido.' : 'Confirmando tu pago…'}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-ink-500">
          {confirmed && esPase
            ? 'Aquí están tus códigos, uno por cada test. También quedan guardados en tu panel.'
            : confirmed && added === 0
            ? 'Tu compra quedó lista. Ya puedes entrar y empezar.'
            : confirmed
            ? `Sumamos ${added} ${added === 1 ? 'crédito' : 'créditos'} a tu cuenta. Tienes ${credits ?? '…'} disponibles.`
            : timedOut
              ? 'Tus créditos aparecerán en tu panel en unos minutos. Si no, escríbenos y lo resolvemos.'
              : 'Esto toma solo unos segundos.'}
        </p>

        {confirmed && user && esPase && <MisCodigosPase esperar />}

        {confirmed && user && <DefinirClave email={user.email ?? ''} />}

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={next} className="btn-primary px-7 py-3.5">
            {next.startsWith('/tests/') ? 'Comenzar mi test' : 'Elegir un test'}
          </Link>
          <Link href="/dashboard" className="btn-ghost px-7 py-3.5">
            Ver mi panel
          </Link>
        </div>
      </div>
    </div>
  )
}

/** Sin contraseña, la cuenta solo vive en este navegador. Definirla aquí es lo que
 *  permite volver a entrar desde otro dispositivo, y no depende de ningún correo. */
function DefinirClave({ email }: { email: string }) {
  const [clave, setClave] = useState('')
  const [estado, setEstado] = useState<'inicial' | 'guardando' | 'lista' | 'error'>('inicial')

  const guardar = async (e: React.FormEvent) => {
    e.preventDefault()
    setEstado('guardando')
    const { error } = await supabase.auth.updateUser({ password: clave })
    setEstado(error ? 'error' : 'lista')
  }

  if (estado === 'lista') {
    return (
      <p className="mx-auto mt-6 max-w-md rounded-2xl bg-brand-soft px-4 py-3 text-sm text-brand-deep">
        Listo. Ya puedes entrar desde cualquier dispositivo con {email} y tu contraseña.
      </p>
    )
  }

  return (
    <form onSubmit={guardar} className="mx-auto mt-8 max-w-sm text-left">
      <p className="text-sm text-ink-500">
        Tu cuenta quedó creada con <span className="font-medium text-ink">{email}</span>. Ponle una contraseña para
        entrar desde otro dispositivo.
      </p>
      <div className="mt-3 flex gap-2">
        <input
          type="password"
          value={clave}
          onChange={(e) => setClave(e.target.value)}
          className="field flex-1"
          placeholder="Nueva contraseña"
          autoComplete="new-password"
          minLength={6}
          required
        />
        <button type="submit" disabled={estado === 'guardando'} className="btn-dark shrink-0 px-5 py-3 text-sm">
          {estado === 'guardando' ? 'Guardando…' : 'Guardar'}
        </button>
      </div>
      {estado === 'error' && <p className="mt-2 text-sm text-red-600">No pudimos guardarla. Intenta de nuevo.</p>}
    </form>
  )
}

export default function SuccessPage() {
  return (
    <>
      <Header />
      <main className="flex-grow px-5 py-16 sm:py-24">
        <Suspense fallback={<div className="mx-auto h-96 max-w-2xl animate-pulse rounded-[2.5rem] bg-white" />}>
          <SuccessContent />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
