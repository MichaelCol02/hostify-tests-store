// Tests que viven dentro de la tienda en lugar de en un sitio aparte.
// En store_tests.url van como «interno:<id>» y /t/<intento> los entrega desde
// aquí. Para sumar uno: guarda su HTML en tests-internos/ y agrégalo abajo.
import estiloCrianza from '@/tests-internos/estilo-crianza.html'
import lenguajesAmor from '@/tests-internos/lenguajes-amor.html'
import inteligenciasHijo from '@/tests-internos/inteligencias-hijo.html'
import florecimiento from '@/tests-internos/florecimiento.html'
import intimidadMatrimonio from '@/tests-internos/intimidad-matrimonio.html'
import listoParaAmar from '@/tests-internos/listo-para-amar.html'
import cronotipo from '@/tests-internos/cronotipo.html'
import nivelEnfoque from '@/tests-internos/nivel-enfoque.html'
import calidezFirmeza from '@/tests-internos/calidez-firmeza.html'
import areasVida from '@/tests-internos/areas-vida.html'
import vendedorAltoNivel from '@/tests-internos/vendedor-alto-nivel.html'
import oratoria from '@/tests-internos/oratoria.html'
import caracterBerger from '@/tests-internos/caracter-berger.html'
import asertividad from '@/tests-internos/asertividad.html'
import tiempoProcrastinacion from '@/tests-internos/tiempo-procrastinacion.html'
import apego from '@/tests-internos/apego.html'
import saludMatrimonio from '@/tests-internos/salud-matrimonio.html'
import amorDeTuHijo from '@/tests-internos/amor-de-tu-hijo.html'
import temperamentoHijo from '@/tests-internos/temperamento-hijo.html'
import mamaHoy from '@/tests-internos/mama-hoy.html'
import papaPresente from '@/tests-internos/papa-presente.html'
import cincoGrandes from '@/tests-internos/cinco-grandes.html'
import fortalezasCaracter from '@/tests-internos/fortalezas-caracter.html'
import inteligenciaEmocional from '@/tests-internos/inteligencia-emocional.html'
import donesMotivacionales from '@/tests-internos/dones-motivacionales.html'
import { VISTA_INFORME } from '@/lib/vista-informe'

interface TestInterno {
  html: string
  /** Para dos personas: quien compra recibe un enlace aparte para su pareja. */
  pareja?: boolean
}

const TESTS: Record<string, TestInterno> = {
  'estilo-crianza': { html: estiloCrianza },
  'lenguajes-amor': { html: lenguajesAmor },
  'lenguajes-amor-pareja': { html: lenguajesAmor, pareja: true },
  'inteligencias-hijo': { html: inteligenciasHijo },
  florecimiento: { html: florecimiento },
  'intimidad-matrimonio': { html: intimidadMatrimonio },
  'listo-para-amar': { html: listoParaAmar },
  cronotipo: { html: cronotipo },
  'nivel-enfoque': { html: nivelEnfoque },
  'calidez-firmeza': { html: calidezFirmeza },
  'areas-vida': { html: areasVida },
  'vendedor-alto-nivel': { html: vendedorAltoNivel },
  oratoria: { html: oratoria },
  'caracter-berger': { html: caracterBerger },
  asertividad: { html: asertividad },
  'tiempo-procrastinacion': { html: tiempoProcrastinacion },
  apego: { html: apego },
  'salud-matrimonio': { html: saludMatrimonio },
  'amor-de-tu-hijo': { html: amorDeTuHijo },
  'temperamento-hijo': { html: temperamentoHijo },
  'mama-hoy': { html: mamaHoy },
  'papa-presente': { html: papaPresente },
  'cinco-grandes': { html: cincoGrandes },
  'fortalezas-caracter': { html: fortalezasCaracter },
  'inteligencia-emocional': { html: inteligenciaEmocional },
  'dones-motivacionales': { html: donesMotivacionales },
}

export const PREFIJO_INTERNO = 'interno:'

export function testInterno(url: string): TestInterno | null {
  if (!url.startsWith(PREFIJO_INTERNO)) return null
  return TESTS[url.slice(PREFIJO_INTERNO.length)] ?? null
}

/** Le cuenta al test, antes de que cargue, si es para dos y quién lo abre. */
export function conContexto(html: string, contexto: Record<string, unknown>) {
  const etiqueta = `<script>window.HOSTIFY=${JSON.stringify(contexto).replace(/</g, '\\u003c')}</script>`
  return html.includes('</head>') ? html.replace('</head>', `${etiqueta}</head>`) : etiqueta + html
}

/** Imprimir desde dentro de la tienda (el test va en un iframe) sale mal en el
 *  celular: el PDF corta o deforma el informe. Si el test está en un iframe,
 *  «Descargar PDF» abre el mismo test en pantalla completa y allí imprime. */
const IMPRESION = `<script>(function(){
  window.__hzPrint = window.print.bind(window);
  if (window.self !== window.top) {
    var original = window.__hzPrint;
    window.print = function () {
      var w = null;
      // Imprime la versión que la persona está viendo: práctica o profunda.
      var v = typeof window.HOSTIFY_VISTA === 'function' ? window.HOSTIFY_VISTA() : 'profundo';
      try { w = window.open(location.pathname + location.search + '#imprimir-' + v, '_blank'); } catch (e) {}
      if (!w) original();
    };
    return;
  }
  if (location.hash.indexOf('#imprimir') !== 0) return;
  try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  window.addEventListener('load', function () {
    setTimeout(function () { if (typeof window.imprimir === 'function') window.imprimir(); else window.print(); }, 1800);
  });
})();</script>`

/** La vista va antes que la impresión: tiene que leer en el enlace qué
 *  versión imprimir antes de que la impresión lo limpie. */
export function conImpresion(html: string) {
  const extra = VISTA_INFORME + IMPRESION
  return html.includes('</head>') ? html.replace('</head>', `${extra}</head>`) : extra + html
}

/** Solo el selector práctico / profundo, para ver un informe recibido. */
export function conVista(html: string) {
  return html.includes('</head>') ? html.replace('</head>', `${VISTA_INFORME}</head>`) : VISTA_INFORME + html
}
