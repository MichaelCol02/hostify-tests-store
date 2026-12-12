import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FormTestimonio from '@/components/FormTestimonio'

export const metadata: Metadata = {
  title: 'Cuéntanos tu experiencia con Michael Colmenares — Hostify',
  description: 'Deja tu testimonio sobre una conferencia, taller, proceso de coaching o test con Michael Colmenares.',
  robots: { index: false, follow: false },
}

export default function Page() {
  return (
    <>
      <Header />
      <main className="flex-grow bg-ink-100 px-5 py-14 sm:py-20">
        <FormTestimonio />
      </main>
      <Footer />
    </>
  )
}
