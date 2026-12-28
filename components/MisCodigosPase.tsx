'use client'

import { SITIO } from '@/lib/sitio'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { tonoDe } from '@/lib/tonos'

interface Codigo {
  codigo: string
  testId: string
  test: string
  paraDos: boolean
  usado: boolean
  vence: string | null
  /** Fecha de lanzamiento si el test todavía no sale. */
  disponibleDesde: string | null
}

/** Los códigos del pase total: uno por test, para usar o regalar.
 *  Con `esperar`, sigue preguntando unos segundos (justo después del pago,
 *  mientras se crean). Sin códigos, no muestra nada. */
export default function MisCodigosPase({ esperar = false }: { esperar?: boolean }) {
  const [codigos, setCodigos] = useState<Codigo[] | null>(null)
  const [copiado, setCopiado] = useState('')

  useEffect(() => {
    let cancelado = false
    let intentos = 0
    const pedir = async () => {
      const { data } = await supabase.auth.getSession()
      const token = data.session?.access_token
      if (!token) {
        if (esperar && intentos++ < 15 && !cancelado) setTimeout(pedir, 2000)
        return
      }
      const res = await fetch('/api/pase', { headers: { Authorization: `Bearer ${token}` } }).catch(() => null)
      const json = res && res.ok ? await res.json().catch(() => null) : null
      if (cancelado) return
      const lista: Codigo[] = json?.codigos ?? []
      if (lista.length || !esperar || intentos++ >= 15) setCodigos(lista)
      else setTimeout(pedir, 2000)
    }
    pedir()
    return () => {
      cancelado = true
    }
  }, [esperar])

  if (codigos === null) {
    return esperar ? <div className="mx-auto mt-10 h-40 max-w-xl animate-pulse rounded-3xl bg-ink-100" /> : null
  }
  if (codigos.length === 0) return null

  const base = typeof window !== 'undefined' ? window.location.origin : SITIO
  const copiar = async (c: string) => {
    try {
      await navigator.clipboard.writeText(c)
      setCopiado(c)
      setTimeout(() => setCopiado(''), 1500)
    } catch {
      // Si el navegador no deja copiar, el código sigue a la vista.
    }
  }
  const regalo = (c: Codigo) =>
    `https://wa.me/?text=${encodeURIComponent(
      `Te regalo el test «${c.test}» de Hostify${c.paraDos ? ', para hacerlo en pareja' : ''}${c.disponibleDesde ? ` (sale el ${c.disponibleDesde})` : ''}. Entra a ${base}/tests/${c.testId}, toca «¿Tienes un cupón?» y escribe este código: ${c.codigo}`,
    )}`
  const libres = codigos.filter((c) => !c.usado).length

  return (
    <section className="mx-auto mt-10 max-w-3xl text-left">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Tu pase total</p>
          <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Tus {codigos.length} códigos</h2>
          <p className="mt-2 text-[15px] text-ink-500">
            Cada uno abre un test. Úsalo tú o regálalo a tu pareja, tus hijos o tus amigos. Te quedan {libres} sin usar.
          </p>
        </div>
      </div>
      <ul className="mt-6 divide-y divide-black/[0.06] overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-black/[0.05]">
        {codigos.map((c) => {
          const tono = tonoDe(c.testId)
          return (
            <li key={c.codigo} className={`flex flex-wrap items-center gap-3 p-4 sm:flex-nowrap sm:p-5 ${c.usado ? 'opacity-50' : ''}`}>
              <span aria-hidden="true" className="h-10 w-1.5 shrink-0 rounded-full" style={{ background: tono.c }} />
              <div className="min-w-0 flex-1">
                <p className="font-semibold leading-snug">{c.test}</p>
                <p className="mt-0.5 text-xs text-ink-400">
                  {c.paraDos ? 'Vale por los dos' : 'Para una persona'}
                  {c.disponibleDesde && <span className="ml-1.5 font-semibold" style={{ color: tono.texto }}>· Nuevo, sale el {c.disponibleDesde}</span>}
                </p>
              </div>
              <code className="rounded-xl bg-ink-100 px-3 py-1.5 font-mono text-sm font-semibold tracking-wider">{c.codigo}</code>
              {c.usado ? (
                <span className="text-sm font-semibold text-ink-400">Usado</span>
              ) : (
                <span className="flex gap-2">
                  <button type="button" onClick={() => copiar(c.codigo)} className="rounded-full bg-ink-100 px-3 py-1.5 text-sm font-semibold hover:bg-ink-300/50">
                    {copiado === c.codigo ? 'Copiado' : 'Copiar'}
                  </button>
                  <a href={regalo(c)} target="_blank" rel="noopener noreferrer" className="rounded-full px-3 py-1.5 text-sm font-semibold text-white" style={{ background: tono.c }}>
                    Regalar
                  </a>
                  {!c.disponibleDesde && (
                    <Link href={`/tests/${c.testId}`} className="rounded-full px-3 py-1.5 text-sm font-semibold ring-1 ring-black/10 hover:bg-ink-100">
                      Usar
                    </Link>
                  )}
                </span>
              )}
            </li>
          )
        })}
      </ul>
      <p className="mt-3 text-xs text-ink-400">
        Para usar un código: abre el test, toca «¿Tienes un cupón?» y escríbelo. Cada código sirve una vez y dura 12 meses; los de tests nuevos se pueden usar desde el día en que salen.
      </p>
    </section>
  )
}
