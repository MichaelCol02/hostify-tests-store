'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/** Hace aparecer con suavidad, al llegar a ellos, los bloques marcados con
 *  `data-vida`. El estilo vive en globals.css y solo oculta cuando hay JS. */
export default function Vida() {
  const ruta = usePathname()
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-vida]:not(.visto)'))
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('visto'))
      return
    }
    const io = new IntersectionObserver(
      (entradas) => {
        for (const en of entradas) {
          if (en.isIntersecting) {
            en.target.classList.add('visto')
            io.unobserve(en.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [ruta])
  return null
}
