'use client'

import { useEffect, useState } from 'react'

/** Botón flotante que lleva al test gratis. Se esconde cuando la muestra ya
 *  está en pantalla, para no tapar las preguntas. */
export default function IrAMuestra({ color }: { color: string }) {
  const [ver, setVer] = useState(false)
  useEffect(() => {
    const m = document.getElementById('muestra')
    if (!m || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setVer(!e.isIntersecting), { threshold: 0.15 })
    io.observe(m)
    return () => io.disconnect()
  }, [])
  return (
    <a
      href="#muestra"
      className={`fixed inset-x-0 bottom-24 z-40 sm:bottom-6 mx-auto flex w-fit items-center gap-3 rounded-full py-3 pl-3 pr-6 text-base font-semibold text-white shadow-lift ring-1 ring-white/20 transition-all duration-500 print:hidden ${ver ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'}`}
      style={{ background: color }}
      aria-hidden={!ver}
      tabIndex={ver ? 0 : -1}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink motion-safe:animate-bounce" aria-hidden="true">↓</span>
      Empezar el test gratis · 5 preguntas
    </a>
  )
}
