/** La dirección pública de la tienda, en un solo lugar. Se define con la variable
 *  NEXT_PUBLIC_APP_URL del hosting: para cambiar de dominio no se toca el código. */
const RESPALDO = 'https://hostifycol.netlify.app'

function limpiar(valor: string | undefined) {
  try {
    const u = new URL((valor ?? '').trim())
    return u.protocol === 'https:' || u.hostname === 'localhost' ? u.origin : RESPALDO
  } catch {
    return RESPALDO
  }
}

/** Con https y sin barra al final: «https://tests.midominio.com». */
export const SITIO = limpiar(process.env.NEXT_PUBLIC_APP_URL)
/** Solo el nombre, como se escribe en un texto: «tests.midominio.com». */
export const SITIO_CORTO = SITIO.replace(/^https?:\/\//, '')
/** Como quedó escrito dentro de los tests; al servirlos se cambia por el actual. */
export const SITIO_EN_LOS_TESTS = 'hostifycol.netlify.app'
