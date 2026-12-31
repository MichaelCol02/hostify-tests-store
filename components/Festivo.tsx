'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { festivoAhora, MEDIANOCHE_2027, type Festivo } from '@/lib/festivo'

/** Mira el reloj del visitante y cambia solo a la medianoche, sin recargar. */
export function useFestivo(): Festivo {
  const [f, setF] = useState<Festivo>(null)
  useEffect(() => {
    const forzar = new URLSearchParams(window.location.search).get('festivo')
    const ver = () => setF(festivoAhora(Date.now(), forzar))
    ver()
    const falta = MEDIANOCHE_2027 - Date.now()
    // setTimeout no aguanta esperas de más de ~24 días.
    const t = falta > 0 && falta < 2 ** 31 - 1 ? window.setTimeout(ver, falta + 500) : undefined
    return () => window.clearTimeout(t)
  }, [])
  return f
}

const sinMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Nieve pequeña y suave sobre toda la página. No estorba los clics. */
export function Nieve() {
  const f = useFestivo()
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current
    if (f !== 'nieve' || !c || sinMovimiento()) return
    const ctx = c.getContext('2d')!
    let w = 0, h = 0, raf = 0, antes = performance.now()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const medir = () => {
      w = window.innerWidth; h = window.innerHeight
      c.width = w * dpr; c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    medir()
    const n = Math.round(Math.min(72, Math.max(28, w / 20)))
    const copos = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: 0.8 + Math.random() * 1.8, v: 14 + Math.random() * 26,
      fase: Math.random() * 6.28, vaiven: 6 + Math.random() * 14, a: 0.45 + Math.random() * 0.5,
    }))
    const pintar = (ahora: number) => {
      const dt = Math.min(0.05, (ahora - antes) / 1000); antes = ahora
      ctx.clearRect(0, 0, w, h)
      for (const p of copos) {
        p.y += p.v * dt; p.fase += dt * 0.8
        if (p.y > h + 4) { p.y = -4; p.x = Math.random() * w }
        const x = p.x + Math.sin(p.fase) * p.vaiven
        ctx.beginPath(); ctx.arc(x, p.y, p.r, 0, 6.28)
        ctx.fillStyle = `rgba(255,255,255,${p.a})`
        // Un borde gris azulado muy leve, para que se vea también sobre fondo claro.
        ctx.shadowColor = 'rgba(90,110,140,.55)'; ctx.shadowBlur = 3
        ctx.fill()
      }
      raf = requestAnimationFrame(pintar)
    }
    raf = requestAnimationFrame(pintar)
    const pausa = () => { cancelAnimationFrame(raf); if (!document.hidden) { antes = performance.now(); raf = requestAnimationFrame(pintar) } }
    window.addEventListener('resize', medir)
    document.addEventListener('visibilitychange', pausa)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', medir); document.removeEventListener('visibilitychange', pausa) }
  }, [f])
  if (f !== 'nieve') return null
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] h-full w-full print:hidden" />
}

const COLORES = ['#FF6A2B', '#FFB088', '#FFD9A0', '#FFFFFF', '#F5C451']

/** La bienvenida al 2027: aparece sola a la medianoche del 31 de diciembre. */
export function Bienvenida2027() {
  const f = useFestivo()
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current
    if (f !== '2027' || !c || sinMovimiento()) return
    const ctx = c.getContext('2d')!
    let w = 0, h = 0, raf = 0, antes = performance.now()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const medir = () => {
      const r = c.getBoundingClientRect(); w = r.width; h = r.height
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    medir()
    const papel = Array.from({ length: Math.round(Math.min(90, Math.max(40, w / 14))) }, () => nuevo(w, h, true))
    const pintar = (ahora: number) => {
      const dt = Math.min(0.05, (ahora - antes) / 1000); antes = ahora
      ctx.clearRect(0, 0, w, h)
      for (const p of papel) {
        p.y += p.v * dt; p.g += p.vg * dt; p.x += Math.sin(p.g) * 18 * dt
        if (p.y > h + 12) Object.assign(p, nuevo(w, h, false))
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.g)
        ctx.globalAlpha = p.a; ctx.fillStyle = p.c
        // El papel gira: su ancho cambia como si diera vueltas en el aire.
        ctx.fillRect(-p.t / 2, -p.t / 4, p.t * Math.abs(Math.cos(p.g * 1.7)) + 0.6, p.t / 2)
        ctx.restore()
      }
      raf = requestAnimationFrame(pintar)
    }
    raf = requestAnimationFrame(pintar)
    window.addEventListener('resize', medir)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', medir) }
  }, [f])

  if (f !== '2027') return null
  return (
    <section className="relative overflow-hidden bg-ink-900 text-white print:hidden">
      {/* Luz ambiental: dos focos cálidos detrás del año. */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[72rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/40 blur-[128px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-amber-300/30 blur-[96px] motion-safe:animate-deriva-b" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-rose-400/20 blur-[96px]" />
      <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />

      <div className="container-x relative flex min-h-[88svh] flex-col items-center justify-center py-16 text-center">
        <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.32em] text-white/70">Bienvenido al</p>
        <h1 className="delay-1 animate-fade-up font-display font-semibold leading-[0.82] tracking-tightest text-[34vw] sm:text-[18rem]">
          <span className="bg-gradient-to-b from-white via-[#FFD9A0] to-brand bg-clip-text text-transparent">2027</span>
        </h1>
        <p className="delay-2 mt-6 animate-fade-up text-4xl font-semibold leading-tight tracking-tighter text-white sm:text-6xl">El año de crecer.</p>
        <p className="delay-3 mx-auto mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-white/75">
          Este año invierte en ti. Conócete, desarróllate y llega a tu mejor versión, con los que amas al lado.
        </p>

        {/* Vidrio en capas: tres promesas sobre la luz. */}
        <ul className="delay-3 mt-8 grid w-full max-w-3xl animate-fade-up gap-3 sm:grid-cols-3">
          {[
            ['Invierte en ti', 'Empieza por entender cómo eres.'],
            ['Desarróllate', 'Un plan de 21 días con cada test.'],
            ['Tu mejor versión', 'Con tu pareja, tus hijos y tu equipo.'],
          ].map(([t, d]) => (
            <li key={t} className="rounded-3xl bg-white/[0.08] px-6 py-4 text-left ring-1 ring-white/15 backdrop-blur-xl">
              <p className="text-base font-semibold text-white">{t}</p>
              <p className="mt-1 text-xs leading-relaxed text-white/60">{d}</p>
            </li>
          ))}
        </ul>

        <div className="delay-3 mt-8 flex animate-fade-up flex-wrap items-center justify-center gap-4">
          <Link href="/tests" className="btn-primary px-8 py-4 text-base">Empezar mi 2027</Link>
          <Link href="/guias" className="inline-flex items-center rounded-full px-8 py-4 text-base font-semibold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/10">
            Probar 5 preguntas gratis
          </Link>
        </div>
      </div>
    </section>
  )
}

function nuevo(w: number, h: number, repartido: boolean) {
  return {
    x: Math.random() * w, y: repartido ? Math.random() * h : -12,
    v: 26 + Math.random() * 44, g: Math.random() * 6.28, vg: 0.6 + Math.random() * 1.6,
    t: 5 + Math.random() * 7, a: 0.35 + Math.random() * 0.55,
    c: COLORES[Math.floor(Math.random() * COLORES.length)],
  }
}
