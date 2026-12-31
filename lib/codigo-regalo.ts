/** Un enlace de regalo trae el código en la dirección (?codigo=…). Se recuerda
 *  mientras la persona elige su test, para que no tenga que escribirlo. */
export const CODIGO_GUARDADO = 'ht_codigo_regalo'

export function codigoDelEnlace(): string {
  try {
    const c = new URLSearchParams(window.location.search).get('codigo')
    const limpio = (c || '').toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 40)
    if (limpio) sessionStorage.setItem(CODIGO_GUARDADO, limpio)
    return limpio || sessionStorage.getItem(CODIGO_GUARDADO) || ''
  } catch {
    return ''
  }
}
