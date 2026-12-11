'use client'

import Script from 'next/script'
import { usePathname, useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useRef } from 'react'

/** Medición de visitas y compras. Solo se activa si en Netlify existen las
 *  variables NEXT_PUBLIC_GA_ID (Google Analytics 4, "G-...") y
 *  NEXT_PUBLIC_META_PIXEL_ID (píxel de Meta, solo números). Sin ellas no carga nada. */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || ''
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || ''

type Ventana = Window & { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void }

/** Avisa a Google y a Meta que se confirmó una compra. La referencia evita contarla dos veces. */
export function registrarCompra(referencia: string, creditos: number) {
  if (typeof window === 'undefined') return
  const w = window as Ventana
  const clave = `hostify_compra_medida_${referencia}`
  try {
    if (localStorage.getItem(clave)) return
    localStorage.setItem(clave, '1')
  } catch {
    // Sin almacenamiento local igual se mide; a lo sumo una vez de más.
  }
  w.gtag?.('event', 'purchase', { transaction_id: referencia, currency: 'COP', items: [{ item_id: `creditos-${creditos}`, quantity: creditos }] })
  w.fbq?.('track', 'Purchase', { currency: 'COP', value: 0, num_items: creditos }, { eventID: referencia })
}

function VistasDePagina() {
  const ruta = usePathname()
  const params = useSearchParams()
  const primera = useRef(true)
  useEffect(() => {
    // La primera vista la cuentan los propios scripts al cargar.
    if (primera.current) {
      primera.current = false
      return
    }
    const w = window as Ventana
    w.gtag?.('event', 'page_view', { page_path: ruta })
    w.fbq?.('track', 'PageView')
  }, [ruta, params])
  return null
}

export default function Medicion() {
  if (!GA_ID && !PIXEL_ID) return null
  return (
    <>
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
      {PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      )}
      <Suspense fallback={null}>
        <VistasDePagina />
      </Suspense>
    </>
  )
}
