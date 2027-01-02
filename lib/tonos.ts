// Cada familia de tests tiene su color, para que en la portada y el catálogo
// no se vean todos iguales. El naranja de la marca queda para hospitalidad y
// para los botones de compra.

export interface Tono {
  nombre: string
  /** Color principal: barras, etiquetas, botón de la tarjeta. */
  c: string
  /** Fondo suave para el ícono. */
  suave: string
  /** Texto sobre fondo claro (más oscuro, para que se lea). */
  texto: string
}

export const TONOS = {
  amor: { nombre: 'Amor y pareja', c: '#E5466F', suave: '#FDEBF0', texto: '#B8284F' },
  familia: { nombre: 'Familia', c: '#0E9F8E', suave: '#E3F6F3', texto: '#0A7568' },
  autoconocimiento: { nombre: 'Autoconocimiento', c: '#7357F6', suave: '#EFEBFF', texto: '#5338D6' },
  liderazgo: { nombre: 'Liderazgo y equipos', c: '#2F6FEB', suave: '#E8F0FE', texto: '#1F55C2' },
  bienestar: { nombre: 'Bienestar', c: '#2F9E5B', suave: '#E7F5EC', texto: '#227843' },
  dinero: { nombre: 'Finanzas', c: '#D4900A', suave: '#FBF2DE', texto: '#9A6500' },
  hospitalidad: { nombre: 'Hospitalidad', c: '#FF6B2C', suave: '#FFF1EA', texto: '#D94D1A' },
} satisfies Record<string, Tono>

const POR_TEST: Record<string, keyof typeof TONOS> = {
  oratoria: 'liderazgo',
  'vendedor-alto-nivel': 'liderazgo',
  'caracter-berger': 'autoconocimiento',
  asertividad: 'autoconocimiento',
  'tiempo-procrastinacion': 'bienestar',
  apego: 'amor',
  'salud-matrimonio': 'amor',
  'amor-de-tu-hijo': 'familia',
  'temperamento-hijo': 'familia',
  'mama-hoy': 'familia',
  'papa-presente': 'familia',
  'cinco-grandes': 'autoconocimiento',
  'fortalezas-caracter': 'autoconocimiento',
  'dones-motivacionales': 'autoconocimiento',
  'inteligencia-emocional': 'bienestar',
  'lenguajes-amor': 'amor',
  'lenguajes-amor-pareja': 'amor',
  'nuestro-2027': 'amor',
  'cierre-ano-familia': 'familia',
  'stop-en-vivo': 'liderazgo',
  'sancocho-en-vivo': 'liderazgo',
  'bingo-en-vivo': 'liderazgo',
  'eneagrama-pareja': 'amor',
  'estilo-crianza': 'familia',
  'inteligencias-hijo': 'familia',
  'listo-para-amar': 'amor',
  'intimidad-matrimonio': 'amor',
  'calidez-firmeza': 'autoconocimiento',
  florecimiento: 'bienestar',
  cronotipo: 'bienestar',
  'nivel-enfoque': 'bienestar',
  eneagrama: 'autoconocimiento',
  '5-heridas': 'autoconocimiento',
  '5-casas': 'autoconocimiento',
  disc: 'liderazgo',
  '5-niveles-liderazgo': 'liderazgo',
  'checkbox-5-niveles': 'liderazgo',
  'areas-vida': 'bienestar',
  finanzas: 'dinero',
  hii: 'hospitalidad',
}

/** La familia de un test, para agruparlos (por ejemplo en el pie de página). */
export function familiaDe(testId: string): keyof typeof TONOS {
  return POR_TEST[testId] ?? 'hospitalidad'
}

export function tonoDe(testId: string): Tono {
  return TONOS[POR_TEST[testId] ?? 'hospitalidad']
}
