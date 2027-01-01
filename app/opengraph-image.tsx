import { ImageResponse } from 'next/og'
import { publicados } from '@/lib/catalog'

// La imagen que aparece cuando alguien comparte un enlace de Hostify por
// WhatsApp, Instagram o Facebook.
export const alt = 'Hostify Tests: conócete a ti y a los que amas'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const revalidate = 86400

export default function Imagen() {
  const n = publicados().length
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#0A0A0A', color: '#fff', fontFamily: 'sans-serif' }}>
        <div style={{ position: 'absolute', left: -160, top: -200, width: 720, height: 720, borderRadius: 720, background: 'radial-gradient(circle, rgba(255,107,44,.75), rgba(255,107,44,0) 70%)' }} />
        <div style={{ position: 'absolute', right: -200, bottom: -260, width: 760, height: 760, borderRadius: 760, background: 'radial-gradient(circle, rgba(115,87,246,.6), rgba(115,87,246,0) 70%)' }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, width: '100%' }}>
          <div style={{ display: 'flex', fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>
            Host<span style={{ color: '#FF6B2C' }}>ify</span>
            <span style={{ marginLeft: 16, color: 'rgba(255,255,255,.55)', fontWeight: 500 }}>Tests</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 40 }}>
            <div style={{ display: 'flex', fontSize: 280, fontWeight: 800, lineHeight: 0.8, letterSpacing: -12, color: '#FF8A55' }}>{n}</div>
            <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: 8 }}>
              <div style={{ display: 'flex', fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>Conócete a ti</div>
              <div style={{ display: 'flex', fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>y a los que amas.</div>
            </div>
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: 'rgba(255,255,255,.7)' }}>
            Tests para ti, tu pareja, tus hijos y tu equipo · Resultado al terminar
          </div>
        </div>
      </div>
    ),
    size,
  )
}
