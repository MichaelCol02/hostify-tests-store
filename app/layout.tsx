import type { Metadata, Viewport } from 'next'
import { Anton, Archivo_Black, Caveat, DM_Serif_Display, Inter_Tight, Manrope } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/components/AuthProvider'
import WhatsAppButton from '@/components/WhatsAppButton'
import BarraCampana from '@/components/BarraCampana'
import Medicion from '@/components/Medicion'
import Asesor from '@/components/Asesor'
import { Nieve } from '@/components/Festivo'
import Vida from '@/components/Vida'
import { SITIO } from '@/lib/sitio'
import { CREDIT_PACKS, textosPrecio } from '@/lib/pricing'

// Inter Tight stands in for Neue Montreal (brand display face, not freely licensed); Manrope is the brand body face.
const display = Inter_Tight({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-display', display: 'swap' })
const body = Manrope({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body', display: 'swap' })
// Las tipografias de las portadas: cada test combina dos de estas (lib/marcas.ts).
const anton = Anton({ subsets: ['latin'], weight: '400', variable: '--font-anton', display: 'swap' })
const serif = DM_Serif_Display({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' })
const script = Caveat({ subsets: ['latin'], weight: '700', variable: '--font-script', display: 'swap' })
const archivo = Archivo_Black({ subsets: ['latin'], weight: '400', variable: '--font-archivo', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: 'Hostify Tests — Conócete a ti y a los que amas',
  openGraph: { type: 'website', locale: 'es_CO', siteName: 'Hostify Tests' },
  description: `Tests profundos para conocerte, amar mejor a tu pareja, criar con intención y liderar tu equipo. Resultado al terminar, con guía práctica y plan de 21 días. Desde ${textosPrecio(CREDIT_PACKS).desde} por test, o ${textosPrecio(CREDIT_PACKS).porPersonaEquipo} por persona en el paquete Equipo.`,
}

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning className={`${display.variable} ${body.variable} ${anton.variable} ${serif.variable} ${script.variable} ${archivo.variable}`}>
      <body>
        {/* Marca que hay JS antes de pintar, para que los bloques con data-vida aparezcan al llegar; si algo falla, a los 4 s se muestran todos. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');setTimeout(function(){document.documentElement.classList.add('vida-ya')},4000)" }} />
        <AuthProvider>
          <BarraCampana />
          <div className="flex min-h-screen flex-col">{children}</div>
          <WhatsAppButton />
          <Asesor />
        </AuthProvider>
        <Nieve />
        <Vida />
        <Medicion />
      </body>
    </html>
  )
}
