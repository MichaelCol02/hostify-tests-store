// La marca de cada test: su portada, como la carátula de un libro.
// Cada uno tiene su fondo, su tipografía, su símbolo y su color de acento,
// para que en el catálogo ninguno se parezca a otro.

export type Fuente = 'anton' | 'serif' | 'script' | 'archivo'

export type Motivo =
  | 'corazones'
  | 'luces'
  | 'anillos'
  | 'raices'
  | 'arcoiris'
  | 'rueda'
  | 'barras'
  | 'grietas'
  | 'rayos'
  | 'cuadrantes'
  | 'escalones'
  | 'checks'
  | 'casas'
  | 'eneagrama'
  | 'eneagrama-doble'
  | 'flor'
  | 'solluna'
  | 'diana'
  | 'ejes'
  | 'atardecer'

export interface Linea {
  t: string
  f: Fuente
  /** Tamaño en % del ancho de la portada. */
  s: number
  i?: boolean
  /** Color propio de esta línea; si no, el de la marca. */
  c?: string
  /** Espaciado entre letras, en em. */
  ls?: number
}

export interface Marca {
  /** Degradado del fondo, de arriba a la izquierda hacia abajo a la derecha. */
  fondo: [string, string]
  /** Color del texto de la portada. */
  tinta: string
  /** Color del símbolo y de los detalles. */
  acento: string
  motivo: Motivo
  lineas: Linea[]
  /** Fondo oscuro de la ficha del test (el hero). */
  profundo: string
  /** Frases que se turnan bajo el título de la portada. */
  rota?: string[]
}

const ORO = '#E8B84A'

export const MARCAS: Record<string, Marca> = {
  oratoria: {
    fondo: ['#0B0F1E', '#3A2A12'],
    tinta: '#F7F1E1',
    acento: '#F2B84B',
    motivo: 'rayos',
    profundo: '#070A14',
    lineas: [
      { t: 'test insignia', f: 'serif', s: 6, i: true, ls: 0.08 },
      { t: 'ORATORIA', f: 'anton', s: 14 },
      { t: 'el arte de hablar en público', f: 'script', s: 7 },
    ],
  },
  'vendedor-alto-nivel': {
    fondo: ['#0A1A3F', '#2F6FEB'],
    tinta: '#F7F1E1',
    acento: ORO,
    motivo: 'diana',
    profundo: '#06102A',
    lineas: [
      { t: 'test especializado', f: 'serif', s: 6, i: true, ls: 0.08 },
      { t: 'VENDEDOR', f: 'anton', s: 12 },
      { t: 'de alto nivel', f: 'script', s: 8 },
    ],
  },
  'caracter-berger': {
    fondo: ['#0B1330', '#24366E'],
    tinta: '#F7F1E1',
    acento: ORO,
    motivo: 'ejes',
    profundo: '#070C20',
    lineas: [
      { t: 'test especializado', f: 'serif', s: 6, i: true, ls: 0.08 },
      { t: 'TU CARÁCTER', f: 'anton', s: 11.5 },
      { t: 'ocho formas de ser', f: 'script', s: 8 },
    ],
  },
  asertividad: {
    fondo: ['#14213D', '#3B4F7A'],
    tinta: '#FBF7EE',
    acento: '#D8B26E',
    motivo: 'diana',
    profundo: '#0B1426',
    lineas: [
      { t: 'test especializado', f: 'serif', s: 6, i: true, ls: 0.08 },
      { t: 'ASERTIVIDAD', f: 'anton', s: 13 },
      { t: '¿qué tan asertivo eres?', f: 'script', s: 7.5 },
    ],
  },
  'tiempo-procrastinacion': {
    fondo: ['#1A1F1C', '#3E5A4A'],
    tinta: '#F4F1E8',
    acento: '#E3C27A',
    motivo: 'checks',
    profundo: '#101411',
    lineas: [
      { t: 'test especializado', f: 'serif', s: 6, i: true, ls: 0.08 },
      { t: 'TU TIEMPO', f: 'anton', s: 15 },
      { t: 'y tu procrastinación', f: 'script', s: 8 },
    ],
  },
  apego: {
    fondo: ['#3B1D4A', '#C0577E'],
    tinta: '#FFF4F7',
    acento: '#FFC7D6',
    motivo: 'raices',
    profundo: '#24102E',
    lineas: [
      { t: 'Tu estilo de', f: 'serif', s: 8, i: true },
      { t: 'APEGO', f: 'anton', s: 17 },
      { t: 'cómo amas y te aferras', f: 'script', s: 8 },
    ],
  },
  'salud-matrimonio': {
    fondo: ['#4A0F1E', '#D2484F'],
    tinta: '#FFF5EE',
    acento: ORO,
    motivo: 'anillos',
    profundo: '#2C0812',
    lineas: [
      { t: 'La salud de tu', f: 'serif', s: 8, i: true },
      { t: 'MATRIMONIO', f: 'anton', s: 12 },
      { t: 'lo que lo hace durar', f: 'script', s: 8 },
    ],
  },
  'temperamento-hijo': {
    fondo: ['#FFE7A3', '#FF9E57'],
    tinta: '#3A1A05',
    acento: '#C2410C',
    motivo: 'rayos',
    profundo: '#3A1A05',
    lineas: [
      { t: 'El temperamento de', f: 'serif', s: 7.5, i: true },
      { t: 'TU HIJO', f: 'anton', s: 16 },
      { t: 'cómo viene hecho', f: 'script', s: 9 },
    ],
  },
  'cinco-grandes': {
    fondo: ['#0D1B3E', '#3F6FD8'],
    tinta: '#F2F6FF',
    acento: '#9EC2FF',
    motivo: 'barras',
    profundo: '#081229',
    lineas: [
      { t: 'Tus', f: 'serif', s: 8, i: true },
      { t: '5 GRANDES', f: 'anton', s: 14 },
      { t: 'rasgos', f: 'script', s: 11 },
    ],
  },
  'dones-motivacionales': {
    fondo: ['#2B1A05', '#B8862A'],
    tinta: '#FFF8E7',
    acento: '#FFE29A',
    motivo: 'arcoiris',
    profundo: '#1C1103',
    lineas: [
      { t: 'Tus dones', f: 'serif', s: 8, i: true },
      { t: 'MOTIVACIONALES', f: 'anton', s: 10 },
      { t: 'Romanos 12', f: 'script', s: 9 },
    ],
  },
  'mama-hoy': {
    fondo: ['#FCE4EC', '#F4A7B9'],
    tinta: '#4A1427',
    acento: '#C2185B',
    motivo: 'flor',
    profundo: '#3A0F1F',
    lineas: [
      { t: 'carga, culpa e identidad', f: 'serif', s: 6.5, i: true },
      { t: 'MAMÁ HOY', f: 'anton', s: 16 },
      { t: 'cómo estás tú', f: 'script', s: 9 },
    ],
  },
  'papa-presente': {
    fondo: ['#0F2A2A', '#2E8B7A'],
    tinta: '#F0FBF8',
    acento: '#A7F0DD',
    motivo: 'escalones',
    profundo: '#081A1A',
    lineas: [
      { t: 'qué tan cerca estás', f: 'serif', s: 7, i: true },
      { t: 'PAPÁ', f: 'anton', s: 18 },
      { t: 'presente', f: 'script', s: 12 },
    ],
  },
  'fortalezas-caracter': {
    fondo: ['#1E1147', '#7A4CE0'],
    tinta: '#F5F1FF',
    acento: ORO,
    motivo: 'cuadrantes',
    profundo: '#120A2E',
    lineas: [
      { t: 'Tus fortalezas de', f: 'serif', s: 7.5, i: true },
      { t: 'CARÁCTER', f: 'anton', s: 14 },
      { t: 'lo mejor de ti', f: 'script', s: 9 },
    ],
  },
  'inteligencia-emocional': {
    fondo: ['#06343B', '#16A3A8'],
    tinta: '#EFFFFE',
    acento: '#9FF3EE',
    motivo: 'rueda',
    profundo: '#032227',
    lineas: [
      { t: 'Tu inteligencia', f: 'serif', s: 8, i: true },
      { t: 'EMOCIONAL', f: 'anton', s: 13 },
      { t: 'sentir con cabeza', f: 'script', s: 9 },
    ],
  },
  'amor-de-tu-hijo': {
    fondo: ['#FFF1E6', '#FFB4A2'],
    tinta: '#4A1E14',
    acento: '#E5466F',
    motivo: 'corazones',
    profundo: '#3A140C',
    lineas: [
      { t: 'Cómo se siente amado', f: 'serif', s: 7.5, i: true },
      { t: 'TU HIJO', f: 'anton', s: 16 },
      { t: 'para que tu amor le llegue', f: 'script', s: 7 },
    ],
  },
  florecimiento: {
    fondo: ['#123D26', '#3FAE6A'],
    tinta: '#F3FCF6',
    acento: '#F7B6C8',
    motivo: 'flor',
    profundo: '#0A2416',
    lineas: [
      { t: 'Tu nivel de', f: 'serif', s: 8, i: true },
      { t: 'FLORECIMIENTO', f: 'anton', s: 12.5 },
    ],
  },
  'intimidad-matrimonio': {
    fondo: ['#3A0F1F', '#A32E52'],
    tinta: '#FFF2EE',
    acento: '#E8B4A0',
    motivo: 'anillos',
    profundo: '#24080F',
    lineas: [
      { t: 'La', f: 'serif', s: 8, i: true },
      { t: 'INTIMIDAD', f: 'anton', s: 17 },
      { t: 'en tu matrimonio', f: 'serif', s: 8.5, i: true, c: '#E8B4A0' },
    ],
  },
  'listo-para-amar': {
    fondo: ['#FDE8EE', '#F7C9D6'],
    tinta: '#8E1238',
    acento: '#E5466F',
    motivo: 'corazones',
    profundo: '#3A0717',
    lineas: [
      { t: '¿Listo', f: 'script', s: 13 },
      { t: 'PARA AMAR?', f: 'anton', s: 15 },
    ],
  },
  cronotipo: {
    fondo: ['#1B2366', '#F2A541'],
    tinta: '#FFF8EC',
    acento: '#FFE2A8',
    motivo: 'solluna',
    profundo: '#0E1340',
    lineas: [
      { t: 'Tu cronotipo', f: 'serif', s: 8, i: true },
      { t: '¿ALONDRA', f: 'anton', s: 13 },
      { t: 'o búho?', f: 'script', s: 11 },
    ],
  },
  'nivel-enfoque': {
    fondo: ['#06303D', '#0F7C9C'],
    tinta: '#ECFAFE',
    acento: '#F2C14E',
    motivo: 'diana',
    profundo: '#041E27',
    lineas: [
      { t: 'Tu nivel de', f: 'serif', s: 8, i: true },
      { t: 'ENFOQUE', f: 'archivo', s: 16, c: '#F2C14E' },
    ],
  },
  'calidez-firmeza': {
    fondo: ['#2F4A6D', '#C8602C'],
    tinta: '#FFF6EF',
    acento: '#FFD2B3',
    motivo: 'ejes',
    profundo: '#1A2A40',
    lineas: [
      { t: 'Cómo te perciben', f: 'serif', s: 7.5, i: true },
      { t: 'CALIDEZ', f: 'anton', s: 13 },
      { t: 'y firmeza', f: 'script', s: 10, c: '#FFD2B3' },
    ],
  },
  'lenguajes-amor': {
    fondo: ['#7A0F31', '#E5466F'],
    tinta: '#FFF4F6',
    acento: '#FFC2D1',
    motivo: 'corazones',
    profundo: '#3A0717',
    lineas: [
      { t: 'Cómo te sientes', f: 'script', s: 9 },
      { t: 'AMADO', f: 'anton', s: 20 },
    ],
  },
  'lenguajes-amor-pareja': {
    fondo: ['#2E0A18', '#A32E52'],
    tinta: '#FFF1EC',
    acento: '#F4B9A7',
    motivo: 'anillos',
    profundo: '#22070F',
    lineas: [
      { t: 'CÓMO NOS', f: 'anton', s: 8, ls: 0.06 },
      { t: 'amamos', f: 'serif', s: 18, i: true, c: '#F4B9A7' },
    ],
  },
  'estilo-crianza': {
    fondo: ['#F4ECDF', '#E2D3BA'],
    tinta: '#0A5A51',
    acento: '#0E9F8E',
    motivo: 'raices',
    profundo: '#06352F',
    lineas: [
      { t: 'Tu estilo de', f: 'serif', s: 9, i: true },
      { t: 'CRIANZA', f: 'anton', s: 22 },
    ],
  },
  'inteligencias-hijo': {
    fondo: ['#FBF5E9', '#F3E7CF'],
    tinta: '#14213D',
    acento: '#0E9F8E',
    motivo: 'arcoiris',
    profundo: '#0B1830',
    lineas: [
      { t: 'LAS', f: 'archivo', s: 5.5, ls: 0.2 },
      { t: 'INTELIGENCIAS', f: 'archivo', s: 9.6 },
      { t: 'de tu hijo', f: 'script', s: 12, c: '#0E9F8E' },
    ],
  },
  'nuestro-2027': {
    fondo: ['#0A1828', '#A8626A'],
    tinta: '#FFF3DF',
    acento: '#FFB07A',
    motivo: 'atardecer',
    profundo: '#081320',
    lineas: [
      { t: 'NUESTRO', f: 'archivo', s: 5.5, ls: 0.32 },
      { t: '2027', f: 'serif', s: 25 },
    ],
    rota: ['una cita para soñar juntos', 'tres metas que sí se miden', 'un tablero para todo el año'],
  },
  'cierre-ano-familia': {
    fondo: ['#071A16', '#7A3B1E'],
    tinta: '#FFF6E0',
    acento: '#F6C453',
    motivo: 'luces',
    profundo: '#061511',
    lineas: [
      { t: 'CIERRE DE AÑO', f: 'archivo', s: 6, ls: 0.24 },
      { t: 'en familia', f: 'script', s: 21 },
    ],
    rota: ['una noche para reír y agradecer', 'un sueño por cada persona', 'del más pequeño al más grande'],
  },
  'stop-en-vivo': {
    fondo: ['#2A0A12', '#E5383B'],
    tinta: '#FFF4EC',
    acento: '#FFD166',
    motivo: 'rayos',
    profundo: '#1C060C',
    lineas: [
      { t: 'STOP', f: 'anton', s: 30 },
      { t: 'EN VIVO', f: 'archivo', s: 6, ls: 0.32 },
    ],
    rota: ['el rompehielo de cualquier reunión', 'todos juegan desde su celular', 'el sistema califica solo'],
  },
  'sancocho-en-vivo': {
    fondo: ['#06302E', '#14A098'],
    tinta: '#F2FFFB',
    acento: '#FFC857',
    motivo: 'cuadrantes',
    profundo: '#042321',
    lineas: [
      { t: 'SANCOCHO', f: 'anton', s: 17 },
      { t: 'letras revueltas', f: 'script', s: 12 },
    ],
    rota: ['dos equipos, una olla de letras', 'sirve para 10 o para 300', 'la pantalla lleva el marcador'],
  },
  'bingo-en-vivo': {
    fondo: ['#1B0F3B', '#6C3BD9'],
    tinta: '#F6F1FF',
    acento: '#FFD166',
    motivo: 'luces',
    profundo: '#130A2B',
    lineas: [
      { t: 'BINGO', f: 'anton', s: 26 },
      { t: 'EN VIVO', f: 'archivo', s: 6, ls: 0.32 },
    ],
    rota: ['el cartón va en el celular', 'la pantalla canta las balotas', 'el sistema comprueba quién ganó'],
  },
  'areas-vida': {
    fondo: ['#0C2818', '#2F9E5B'],
    tinta: '#F1FBF4',
    acento: '#9BE3B5',
    motivo: 'rueda',
    profundo: '#071A0F',
    lineas: [
      { t: 'EL', f: 'anton', s: 9, ls: 0.08 },
      { t: 'ÁRBOL', f: 'anton', s: 21 },
      { t: 'de tu vida', f: 'serif', s: 10, i: true },
    ],
  },
  finanzas: {
    fondo: ['#0B140E', '#1F3B27'],
    tinta: '#F5EFDF',
    acento: ORO,
    motivo: 'barras',
    profundo: '#070D09',
    lineas: [
      { t: 'Mi relación con el', f: 'serif', s: 8, i: true },
      { t: 'DINERO', f: 'archivo', s: 19, c: ORO },
    ],
  },
  '5-heridas': {
    fondo: ['#101010', '#2B2420'],
    tinta: '#F3EDE4',
    acento: ORO,
    motivo: 'grietas',
    profundo: '#0A0A0A',
    lineas: [
      { t: 'LAS 5', f: 'anton', s: 8, c: ORO, ls: 0.12 },
      { t: 'HERIDAS', f: 'anton', s: 21 },
      { t: 'y sus armaduras', f: 'serif', s: 7, i: true },
    ],
  },
  hii: {
    fondo: ['#1C0A02', '#FF6B2C'],
    tinta: '#FFF5EF',
    acento: '#FFB48F',
    motivo: 'rayos',
    profundo: '#140701',
    lineas: [
      { t: 'HOSPITALITY', f: 'anton', s: 12.5 },
      { t: 'INTELLIGENCE', f: 'anton', s: 12.5 },
      { t: 'index', f: 'serif', s: 10, i: true },
    ],
  },
  disc: {
    fondo: ['#111111', '#1D1D1D'],
    tinta: '#FFFFFF',
    acento: '#FFFFFF',
    motivo: 'cuadrantes',
    profundo: '#0D0D0D',
    lineas: [
      { t: 'DISC', f: 'archivo', s: 27, ls: 0.02 },
      { t: 'tu perfil conductual', f: 'serif', s: 7.5, i: true },
    ],
  },
  '5-niveles-liderazgo': {
    fondo: ['#081634', '#2F6FEB'],
    tinta: '#F0F5FF',
    acento: '#9DBCFF',
    motivo: 'escalones',
    profundo: '#050E22',
    lineas: [
      { t: 'TU ESCALERA', f: 'anton', s: 13 },
      { t: 'de liderazgo', f: 'serif', s: 11, i: true },
    ],
  },
  'checkbox-5-niveles': {
    fondo: ['#EEF3FE', '#D9E5FD'],
    tinta: '#0B1B3F',
    acento: '#2F6FEB',
    motivo: 'checks',
    profundo: '#081634',
    lineas: [
      { t: 'AUDITORÍA', f: 'archivo', s: 12 },
      { t: 'de liderazgo', f: 'script', s: 11, c: '#2F6FEB' },
    ],
  },
  '5-casas': {
    fondo: ['#1A1240', '#7357F6'],
    tinta: '#F4F1FF',
    acento: '#C9BCFF',
    motivo: 'casas',
    profundo: '#0F0A28',
    lineas: [
      { t: 'TEST', f: 'anton', s: 6.5, ls: 0.3 },
      { t: '5 CASAS', f: 'anton', s: 20 },
      { t: 'tu propósito', f: 'serif', s: 7.5, i: true },
    ],
  },
  eneagrama: {
    fondo: ['#120D2A', '#4B2FB8'],
    tinta: '#F3F0FF',
    acento: '#B7A6FF',
    motivo: 'eneagrama',
    profundo: '#0B0820',
    lineas: [
      { t: 'ENEAGRAMA', f: 'anton', s: 16 },
      { t: 'tu esencia', f: 'serif', s: 9, i: true },
    ],
  },
  'eneagrama-pareja': {
    fondo: ['#1C0C2B', '#8E2A6B'],
    tinta: '#FFF0F8',
    acento: '#F3A9D2',
    motivo: 'eneagrama-doble',
    profundo: '#13071E',
    lineas: [
      { t: 'ENEAGRAMA', f: 'anton', s: 14 },
      { t: 'en pareja', f: 'script', s: 13, c: '#F3A9D2' },
    ],
  },
}

/** Para un test nuevo que todavía no tiene marca: una portada sobria con su nombre. */
export function marcaDe(id: string, nombre: string): Marca {
  return (
    MARCAS[id] ?? {
      fondo: ['#1C0A02', '#FF6B2C'],
      tinta: '#FFF5EF',
      acento: '#FFB48F',
      motivo: 'rayos',
      profundo: '#140701',
      lineas: [{ t: nombre.toUpperCase(), f: 'anton', s: nombre.length > 18 ? 8 : 12 }],
    }
  )
}

/** ¿La portada es clara? Entonces el texto de encima va oscuro. */
export function esClara(m: Marca) {
  return luz(m.fondo[0]) > 0.7
}

function luz(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
}

/** El color vivo de la marca, para barras, anillos y detalles sobre fondo blanco.
 *  Si el fondo de la portada es muy claro o muy oscuro, se usa el acento. */
export function colorVivo(m: Marca) {
  const l = luz(m.fondo[1])
  if (l > 0.25 && l < 0.75) return m.fondo[1]
  const la = luz(m.acento)
  return la > 0.75 ? m.fondo[1] === '#1D1D1D' ? '#2F6FEB' : '#B8862B' : m.acento
}
