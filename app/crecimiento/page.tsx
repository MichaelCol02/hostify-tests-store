import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Crecimiento from '@/components/Crecimiento'
import { AREAS, DECLARO_URL } from '@/lib/crecimiento'
import { publicados } from '@/lib/catalog'

export const revalidate = 600
export const metadata: Metadata = {
  title: 'Crecimiento gratis — Hostify Tests',
  description: 'Una declaración para tu día, inspirada en la Biblia. Elige un área de tu vida y recibe la tuya, gratis y sin registro.',
  // Zona de prueba: todavía no sale en buscadores.
  robots: { index: false, follow: true },
}

export default function CrecimientoPage() {
  const nombres = new Map(publicados().map((t) => [t.id, t.name]))
  const areas = AREAS.map((a) => ({
    ...a,
    tests: a.tests.filter((id) => nombres.has(id)).map((id) => ({ id, nombre: nombres.get(id)! })),
  }))
  return (
    <>
      <Header />
      <main className="flex-grow">
        <Crecimiento areas={areas} declaro={DECLARO_URL} />
      </main>
      <Footer />
    </>
  )
}
