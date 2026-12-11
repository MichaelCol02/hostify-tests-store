import { CAMPANA, PASE, campanaActiva } from './campana'
import { getProducto } from './productos'
import { estaPublicado, getCatalogTest } from './catalog'

export type PackId = 'single' | 'trio' | 'team' | 'pareja' | 'pase' | `solo-${string}`

/** Un test especializado (3 créditos, una persona) también se vende solo, sin
 *  paquete: no entrega créditos, abre ese test directamente al confirmar el pago. */
export const PRECIO_SOLO = { cop: 25000, usd: 7 }
export const PREFIJO_SOLO = 'solo-'

/** El test que abre una compra «solo este test», o nada si el id no es de ese tipo. */
export function testDeCompraSolo(id: unknown): string | undefined {
  if (typeof id !== 'string' || !id.startsWith(PREFIJO_SOLO)) return undefined
  const test = getCatalogTest(id.slice(PREFIJO_SOLO.length))
  if (!test || test.credits < 3 || test.people > 1 || !estaPublicado(test)) return undefined
  return test.id
}

export function packSolo(testId: string): CreditPack | undefined {
  const id = `${PREFIJO_SOLO}${testId}` as PackId
  if (!testDeCompraSolo(id)) return undefined
  return { id, credits: 1, priceCop: PRECIO_SOLO.cop, priceUsd: PRECIO_SOLO.usd, name: 'Solo este test', tagline: 'Para hacerlo tú, sin comprar paquete.', badge: 'Para ti' }
}

export interface CreditPack {
  id: PackId
  credits: number
  priceUsd: number
  /** Precio en pesos para cobrar con Wompi. Redondeado, no convertido al vuelo:
   *  una tarifa que cambia con el dólar confunde y rompe la confianza. */
  priceCop: number
  name: string
  tagline: string
  badge?: string
  /** Contextual packs are sized for one specific test and are not offered in the
   *  general pricing grid, where they would sit next to a cheaper-per-credit pack
   *  and read as a worse deal than they are. */
  contextual?: boolean
  /** Lo que costaba antes de la oferta. Solo lo pone la campaña. */
  antesCop?: number
  antesUsd?: number
  /** Créditos de regalo frente a lo normal. Solo lo pone la campaña. */
  regalo?: number
}

export const CREDIT_PACKS: CreditPack[] = [
  { id: 'single', credits: 1, priceUsd: 5, priceCop: 20000, name: 'Individual', tagline: 'Para empezar por ti.' },
  { id: 'trio', credits: 3, priceUsd: 9, priceCop: 36000, name: 'Trío', tagline: 'Para ti, tu pareja y alguien más.', badge: 'Ideal en familia' },
  { id: 'team', credits: 10, priceUsd: 15, priceCop: 60000, name: 'Equipo', tagline: 'Para toda la familia o tu equipo.', badge: 'Mejor valor' },
]

export const CONTEXTUAL_PACKS: CreditPack[] = [
  {
    id: 'pareja',
    credits: 2,
    priceUsd: 7,
    priceCop: 28000,
    name: 'Pareja',
    tagline: 'Los dos perfiles y la lectura conjunta.',
    badge: 'Para dos',
    contextual: true,
  },
]

const BASE_PACKS: CreditPack[] = [...CREDIT_PACKS, ...CONTEXTUAL_PACKS]

/** Aplica la oferta vigente a un paquete. Todo lo que muestra o cobra un
 *  precio pasa por aquí, así que la pantalla y la caja nunca discrepan. */
export function conCampana(pack: CreditPack, ahora?: number): CreditPack {
  if (!campanaActiva(ahora)) return pack
  const oferta = CAMPANA.ofertas[pack.id]
  if (!oferta) return pack
  return {
    ...pack,
    priceCop: oferta.priceCop,
    priceUsd: oferta.priceUsd,
    credits: oferta.creditos,
    antesCop: oferta.priceCop < pack.priceCop ? pack.priceCop : undefined,
    antesUsd: oferta.priceUsd < pack.priceUsd ? pack.priceUsd : undefined,
    regalo: oferta.creditos > pack.credits ? oferta.creditos - pack.credits : undefined,
  }
}

/** Los paquetes como se venden hoy: con oferta si la hay, normales si no. */
export function packsVigentes(packs: CreditPack[] = CREDIT_PACKS, ahora?: number): CreditPack[] {
  return packs.map((p) => conCampana(p, ahora))
}

export const ALL_PACKS: CreditPack[] = BASE_PACKS

/** Con Wompi configurado la tienda cobra en pesos; sin él, sigue en dólares.
 *  Mostrar una moneda y cobrar en otra es la forma más rápida de perder una venta. */
export const COBRO_EN_PESOS = Boolean(process.env.NEXT_PUBLIC_WOMPI_PUBLIC_KEY)

export const MONEDA = COBRO_EN_PESOS ? 'COP' : 'USD'

/** La pasarela que de verdad cobra, para no prometer una y cobrar con otra. */
export const PASARELA = COBRO_EN_PESOS ? 'Wompi' : 'Stripe'

const EN_LETRAS = ['cero', 'un', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez']
const enLetras = (n: number) => EN_LETRAS[n] ?? String(n)

/** Textos de precio para la portada y los metadatos, calculados de los paquetes
 *  que se cobran (con la oferta si está vigente). Así ningún texto queda viejo. */
export function textosPrecio(packs: CreditPack[] = packsVigentes()) {
  const por = (id: PackId) => packs.find((p) => p.id === id)!
  const single = por('single'), trio = por('trio'), team = por('team')
  const tramo = (p: CreditPack) =>
    `${enLetras(p.credits)} ${p.credits === 1 ? 'test' : 'tests'} por ${formatPrecio(precioPack(p))}`
  const lista = `${tramo(single)}, ${tramo(trio)} o ${tramo(team)}`
  return {
    /** "$20.000": lo que cuesta el paquete más pequeño. */
    desde: formatPrecio(precioPack(single)),
    /** "$6.000": cada test en el paquete Equipo. */
    porPersonaEquipo: formatPrecio(pricePerTest(team)),
    /** "Un test por $20.000, tres tests por $36.000 o diez tests por $60.000" */
    lista: lista.charAt(0).toUpperCase() + lista.slice(1),
  }
}

/** Checkout validates against every sellable pack, not just the ones on display.
 *  Devuelve el paquete con la oferta ya aplicada: el cobro y los créditos que
 *  entrega salen de aquí, nunca de lo que mande el navegador. */
export function getPack(id: unknown, ahora?: number): CreditPack | undefined {
  // El pase total solo se vende durante la campaña. No entrega créditos sueltos:
  // entrega códigos, uno por test, y eso lo resuelve quien abona la compra.
  if (id === PASE.id) {
    if (!campanaActiva(ahora)) return undefined
    return { id: PASE.id, credits: 0, priceCop: PASE.priceCop, priceUsd: PASE.priceUsd, name: PASE.nombre, tagline: 'Todos los tests, un código por cada uno.' }
  }
  const base = BASE_PACKS.find((p) => p.id === id)
  if (base) return conCampana(base, ahora)

  const solo = testDeCompraSolo(id)
  if (solo) return packSolo(solo)

  // Los recursos se cobran igual que un paquete, pero no entregan créditos:
  // lo que entregan es acceso, y eso lo resuelve quien abona la compra.
  const producto = getProducto(id)
  if (!producto) return undefined
  return {
    id: producto.id as PackId,
    credits: 0,
    priceCop: producto.priceCop,
    priceUsd: producto.priceUsd,
    name: producto.nombre,
    tagline: producto.gancho,
  }
}

export function precioPack(pack: CreditPack) {
  return COBRO_EN_PESOS ? pack.priceCop : pack.priceUsd
}

export function pricePerTest(pack: CreditPack) {
  return precioPack(pack) / pack.credits
}

/** Lo que cuesta abrir un test: el paquete más barato que alcanza para sus créditos.
 *  El de pareja son 2 créditos, y el paquete Pareja los cubre más barato que dos sueltos. */
export function getTestPrice(credits: number, ahora?: number) {
  const conPaquete = Math.min(
    ...packsVigentes(ALL_PACKS, ahora)
      .filter((p) => p.credits >= credits)
      .map((p) => precioPack(p))
  )
  // Los especializados (3 créditos) también se venden solos.
  if (credits >= 3) return Math.min(conPaquete, COBRO_EN_PESOS ? PRECIO_SOLO.cop : PRECIO_SOLO.usd)
  return conPaquete
}

/** El precio por test más bajo del catálogo de paquetes, para el "desde". */
export function getCheapestPerTest(ahora?: number) {
  return Math.min(...packsVigentes(CREDIT_PACKS, ahora).map(pricePerTest))
}

/** Lo que costaba antes de la oferta, para mostrarlo tachado. */
export function precioAntes(pack: CreditPack) {
  return COBRO_EN_PESOS ? pack.antesCop : pack.antesUsd
}

export function formatUsd(value: number) {
  return `$${Number.isInteger(value) ? value : value.toFixed(2)}`
}

export function formatPrecio(valor: number) {
  return COBRO_EN_PESOS ? `$${Math.round(valor).toLocaleString('es-CO')}` : formatUsd(valor)
}
