import type { MetadataRoute } from 'next'
import { juegos, publicados } from '@/lib/catalog'
import { guiaDe } from '@/lib/guias'
import { SITIO } from '@/lib/sitio'

const BASE = SITIO

/** El mapa del sitio para Google: portada, catálogo, precios y cada test publicado. */
export default function sitemap(): MetadataRoute.Sitemap {
  const hoy = new Date()
  return [
    { url: `${BASE}/`, lastModified: hoy, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/tests`, lastModified: hoy, changeFrequency: 'weekly', priority: 0.9 },
    ...['pareja', 'familia', 'profesionales'].map((id) => ({ url: `${BASE}/${id}`, lastModified: hoy, changeFrequency: 'weekly' as const, priority: 0.9 })),
    { url: `${BASE}/precios`, lastModified: hoy, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/guias`, lastModified: hoy, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/recursos`, lastModified: hoy, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/crecimiento`, lastModified: hoy, changeFrequency: 'weekly', priority: 0.8 },
    ...juegos().map((t) => ({ url: `${BASE}/tests/${t.id}`, lastModified: hoy, changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...publicados().filter((t) => guiaDe(t.id)).map((t) => ({ url: `${BASE}/guias/${t.id}`, lastModified: hoy, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...publicados().map((t) => ({ url: `${BASE}/tests/${t.id}`, lastModified: hoy, changeFrequency: 'monthly' as const, priority: 0.8 })),
  ]
}
