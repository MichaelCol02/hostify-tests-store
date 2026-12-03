import { CAMPANA, PASE, campanaActiva } from './campana'
import { estaPublicado, getCatalogTest, type CatalogTest } from './catalog'
import { CREDIT_PACKS, CONTEXTUAL_PACKS, COBRO_EN_PESOS } from './pricing'

/** Pase total de Black Friday: un solo pago y un código por cada test que hay
 *  a la venta ese día. Cada código abre su test (los de pareja valen por los
 *  dos), y se pueden usar o regalar. Solo se vende mientras dura la campaña. */

export { PASE }

export function paseActivo(ahora?: number) {
  return campanaActiva(ahora)
}

/** Los tests que entran en el pase, fijos: los 13 de Black Friday, los 7 del 28 de
 *  noviembre y los 10 del 3 de diciembre. Los tests especializados (Berger,
 *  asertividad y tiempo) no entran: se venden aparte. */
export const PASE_INCLUYE = [
  'lenguajes-amor',
  'lenguajes-amor-pareja',
  'estilo-crianza',
  'areas-vida',
  'finanzas',
  '5-heridas',
  'hii',
  'disc',
  '5-niveles-liderazgo',
  'checkbox-5-niveles',
  '5-casas',
  'eneagrama',
  'eneagrama-pareja',
  'inteligencias-hijo',
  'florecimiento',
  'intimidad-matrimonio',
  'listo-para-amar',
  'cronotipo',
  'nivel-enfoque',
  'calidez-firmeza',
  'apego',
  'salud-matrimonio',
  'amor-de-tu-hijo',
  'temperamento-hijo',
  'mama-hoy',
  'papa-presente',
  'cinco-grandes',
  'fortalezas-caracter',
  'inteligencia-emocional',
  'dones-motivacionales',
]

export function testsDelPase(): CatalogTest[] {
  return PASE_INCLUYE.map((id) => getCatalogTest(id)).filter((t): t is CatalogTest => t !== undefined)
}

/** Los del pase que todavía no salen a la venta. */
export function nuevosDelPase(ahora = new Date()): CatalogTest[] {
  return testsDelPase().filter((t) => !estaPublicado(t, ahora))
}

export function precioPase() {
  return COBRO_EN_PESOS ? PASE.priceCop : PASE.priceUsd
}

/** Lo que costarían esos mismos tests comprados uno a uno, a precio normal (sin oferta). */
export function valorNormalPase() {
  const suelto = CREDIT_PACKS[0]
  const pareja = CONTEXTUAL_PACKS.find((p) => p.id === 'pareja')!
  const precio = (p: { priceCop: number; priceUsd: number }) => (COBRO_EN_PESOS ? p.priceCop : p.priceUsd)
  return testsDelPase().reduce((s, t) => s + (t.credits >= 2 ? precio(pareja) : precio(suelto) * t.credits), 0)
}

/** Fin de la venta del pase, para mostrarlo en pantalla. */
export const FIN_PASE = CAMPANA.hasta

/** Marca con la que se guardan los códigos de una compra: de quién son y de qué pago salieron. */
export const notaPase = (usuario: string, referencia: string) => `Pase BF|${usuario}|${referencia}`
export const prefijoNotaPase = (usuario: string) => `Pase BF|${usuario}|`
