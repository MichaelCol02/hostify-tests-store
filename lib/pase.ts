import { CAMPANA, PASE, campanaActiva } from './campana'
import { publicados, type CatalogTest } from './catalog'
import { CREDIT_PACKS, CONTEXTUAL_PACKS, COBRO_EN_PESOS } from './pricing'

/** Pase total de Black Friday: un solo pago y un código por cada test que hay
 *  a la venta ese día. Cada código abre su test (los de pareja valen por los
 *  dos), y se pueden usar o regalar. Solo se vende mientras dura la campaña. */

export { PASE }

export function paseActivo(ahora?: number) {
  return campanaActiva(ahora)
}

/** Los tests que entran en el pase: los que están a la venta en este momento. */
export function testsDelPase(ahora?: number): CatalogTest[] {
  return publicados(ahora === undefined ? new Date() : new Date(ahora))
}

export function precioPase() {
  return COBRO_EN_PESOS ? PASE.priceCop : PASE.priceUsd
}

/** Lo que costarían esos mismos tests comprados uno a uno, a precio normal (sin oferta). */
export function valorNormalPase(ahora?: number) {
  const suelto = CREDIT_PACKS[0]
  const pareja = CONTEXTUAL_PACKS.find((p) => p.id === 'pareja')!
  const precio = (p: { priceCop: number; priceUsd: number }) => (COBRO_EN_PESOS ? p.priceCop : p.priceUsd)
  return testsDelPase(ahora).reduce((s, t) => s + (t.credits >= 2 ? precio(pareja) : precio(suelto) * t.credits), 0)
}

/** Fin de la venta del pase, para mostrarlo en pantalla. */
export const FIN_PASE = CAMPANA.hasta

/** Marca con la que se guardan los códigos de una compra: de quién son y de qué pago salieron. */
export const notaPase = (usuario: string, referencia: string) => `Pase BF|${usuario}|${referencia}`
export const prefijoNotaPase = (usuario: string) => `Pase BF|${usuario}|`
