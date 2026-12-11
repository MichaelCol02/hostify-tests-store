import type { Metadata } from 'next'
import LandingPublico from '@/components/LandingPublico'
import { getPublico } from '@/lib/publicos'

/** La oferta entra y sale por fecha, así que la página se rehace sola cada 10 minutos. */
export const revalidate = 600

export function generateMetadata(): Metadata {
  const p = getPublico('familia')
  return {
    title: p.metaTitulo,
    description: p.metaDescripcion,
    alternates: { canonical: '/familia' },
    openGraph: { type: 'website', locale: 'es_CO', siteName: 'Hostify Tests', title: p.metaTitulo, description: p.metaDescripcion, url: '/familia' },
  }
}

export default function Page() {
  return <LandingPublico p={getPublico('familia')} />
}
