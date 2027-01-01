import type { MetadataRoute } from 'next'

/** Permite guardar Hostify en la pantalla de inicio del celular, como una app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Hostify Tests',
    short_name: 'Hostify',
    description: 'Tests para conocerte a ti y a los que amas.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0A0A0A',
    theme_color: '#0A0A0A',
    lang: 'es-CO',
    icons: [{ src: '/favicon.ico', sizes: 'any', type: 'image/x-icon' }],
  }
}
