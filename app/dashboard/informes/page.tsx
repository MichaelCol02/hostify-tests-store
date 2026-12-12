'use client'

import { useEffect, useMemo, useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useAuth } from '@/components/AuthProvider'
import { supabase } from '@/lib/supabase'

interface Informe {
  archivo: string
  testId: string
  test: string
  nombre: string | null
  correo: string | null
  recibido: string
  ver: string
}

/** Los informes que las personas le enviaron a Michael. Solo él los ve. */
export default function MisInformes() {
  const { user, loading, openAuth } = useAuth()
  const [informes, setInformes] = useState<Informe[] | null>(null)
  const [error, setError] = useState('')
  const [filtro, setFiltro] = useState('')
  const [test, setTest] = useState('')

  useEffect(() => {
    if (loading || !user) return
    ;(async () => {
      const { data } = await supabase.auth.getSession()
      const res = await fetch('/api/informes', { headers: { Authorization: `Bearer ${data.session?.access_token ?? ''}` } })
      if (res.status === 403) return setError('Esta página es solo para el administrador de Hostify.')
      if (!res.ok) return setError('No pudimos cargar los informes. Recarga la página.')
      setInformes((await res.json()).informes)
    })()
  }, [user, loading])

  const tests = useMemo(() => Array.from(new Set((informes ?? []).map((i) => i.test))).sort(), [informes])
  const visibles = (informes ?? []).filter((i) => {
    const q = filtro.trim().toLowerCase()
    return (!test || i.test === test) && (!q || `${i.nombre ?? ''} ${i.correo ?? ''}`.toLowerCase().includes(q))
  })

  return (
    <>
      <Header />
      <main className="flex-grow bg-ink-100 px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <p className="eyebrow">Solo para ti</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tightest">Informes recibidos</h1>
          <p className="mt-3 max-w-2xl text-ink-500">
            Aquí llegan los resultados que cada persona decide enviarte. Toca «Ver informe» y, dentro, «Descargar PDF» para guardarlo.
          </p>

          {!loading && !user && (
            <button type="button" onClick={() => openAuth('login')} className="btn-primary mt-8 px-6 py-3">
              Ingresar
            </button>
          )}
          {error && <p className="mt-8 text-red-600">{error}</p>}
          {user && !error && informes === null && <div className="mt-8 h-40 animate-pulse rounded-4xl bg-white" />}

          {informes && (
            <>
              <div className="mt-8 flex flex-wrap gap-3">
                <input
                  value={filtro}
                  onChange={(e) => setFiltro(e.target.value)}
                  placeholder="Buscar por nombre o correo"
                  className="w-full max-w-sm rounded-full border-0 bg-white px-5 py-3 text-[15px] outline-none ring-1 ring-black/[0.06] focus:ring-2 focus:ring-brand"
                />
                <select value={test} onChange={(e) => setTest(e.target.value)} className="rounded-full border-0 bg-white px-5 py-3 text-[15px] ring-1 ring-black/[0.06]">
                  <option value="">Todos los tests ({informes.length})</option>
                  {tests.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              {!visibles.length && <p className="mt-10 text-ink-500">Todavía no hay informes aquí.</p>}
              <ul className="mt-6 space-y-3">
                {visibles.map((i) => (
                  <li key={i.archivo} className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white px-6 py-5 shadow-soft ring-1 ring-black/[0.05]">
                    <div>
                      <p className="text-lg font-semibold">{i.nombre || i.correo || 'Sin nombre'}</p>
                      <p className="text-sm text-ink-500">
                        {i.test} · {i.correo ?? 'sin correo'} · {new Date(i.recibido).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' })}
                      </p>
                    </div>
                    <a href={i.ver} target="_blank" rel="noopener noreferrer" className="btn-dark px-5 py-2.5 text-sm">
                      Ver informe ↗
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
