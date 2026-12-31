// Genera las guías gratuitas en PDF (2 páginas A4) de cada test publicado: public/guias/<id>.pdf
// Uso: node scripts/guias.mjs [id ...]   → sin ids, todas las que tengan contenido en guias/contenido/
import fs from 'fs'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url'; import { execFileSync } from 'child_process'; import os from 'os'
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const { CATALOG } = await import(pathToFileURL(path.join(R, 'lib/catalog.ts')).href)
const SITIO = 'hostifycol.netlify.app'
const CHROME = process.env.CHROME || [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ...(() => { try { const b = path.join(os.homedir(), '.cache/hyperframes/chrome/chrome-headless-shell'); return fs.readdirSync(b).map((v) => path.join(b, v, 'chrome-headless-shell-mac-arm64/chrome-headless-shell')) } catch { return [] } })(),
].find((p) => fs.existsSync(p))
const b64 = (f) => fs.readFileSync(path.join(R, f)).toString('base64')
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const FUENTES = `
@font-face{font-family:"Inter Tight";src:url(data:font/woff2;base64,${b64('guias/fuentes/InterTight.woff2')}) format("woff2");font-weight:100 900}
@font-face{font-family:"Manrope";src:url(data:font/woff2;base64,${b64('guias/fuentes/Manrope.woff2')}) format("woff2");font-weight:200 800}
@font-face{font-family:"DM Serif";src:url(data:font/woff2;base64,${b64('guias/fuentes/DMSerif-Italic.woff2')}) format("woff2");font-style:italic}`
const FOTO = `data:image/jpeg;base64,${b64('guias/fuentes/michael.jpg')}`
const CSS = `${FUENTES}
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Manrope,sans-serif;color:#111;font-size:10.4pt;line-height:1.5}
.pag{position:relative;width:210mm;height:297mm;padding:16mm 16mm 14mm;overflow:hidden;page-break-after:always;background:#FBFBFD}
.pag:last-child{page-break-after:auto}
.luz{position:absolute;border-radius:50%;pointer-events:none}
.l1{width:150mm;height:150mm;right:-55mm;top:-60mm;background:radial-gradient(circle,rgba(255,107,44,.42),rgba(255,107,44,0) 68%)}
.l2{width:120mm;height:120mm;left:-50mm;bottom:-40mm;background:radial-gradient(circle,rgba(255,177,120,.38),rgba(255,177,120,0) 68%)}
.z{position:relative;z-index:1;height:100%;display:flex;flex-direction:column}
.cab{display:flex;justify-content:space-between;align-items:center;font:700 7.6pt "Inter Tight";letter-spacing:.16em;text-transform:uppercase;color:#6E6E73}
.cab b{color:#D94D1A}
.kick{margin-top:14mm;font:700 8.4pt "Inter Tight";letter-spacing:.18em;text-transform:uppercase;color:#D94D1A}
h1{font:700 39pt/1.02 "Inter Tight";letter-spacing:-.035em;margin-top:3mm;max-width:165mm}
h1.largo{font-size:30pt}
.gancho{font:italic 17pt/1.25 "DM Serif",serif;color:#2A2A2A;margin-top:5mm;max-width:150mm}
.dos{display:grid;grid-template-columns:1fr 1fr;gap:8mm;margin-top:8mm}
.eti{font:700 7.6pt "Inter Tight";letter-spacing:.16em;text-transform:uppercase;color:#86868B;margin-bottom:2mm}
.dos p{color:#2A2A2A}
.mide{margin-top:8mm;flex:1;display:flex;flex-direction:column}
.fila{display:flex;align-items:flex-end;gap:5mm;margin-bottom:4mm}
.num{font:700 62pt/.82 "Inter Tight";letter-spacing:-.05em;color:#FF6B2C}
.fila span{font:600 12pt/1.2 "Inter Tight";padding-bottom:1.5mm;max-width:70mm}
.dims{display:grid;gap:3mm;grid-template-columns:1fr 1fr}
.dim{background:rgba(255,255,255,.72);border:1px solid rgba(255,255,255,.9);border-color:#ECECEF;border-radius:5mm;padding:4mm 4.5mm;display:flex;gap:3.5mm}
.dim i{font:700 9pt "Inter Tight";font-style:normal;color:#D94D1A;min-width:6mm;padding-top:.4mm}
.dim b{display:block;font:700 10.6pt/1.2 "Inter Tight";margin-bottom:.8mm}
.dim p{font-size:9pt;line-height:1.42;color:#3a3a3c}
.dims.c1{grid-template-columns:1fr}.dims.impar .dim:last-child{grid-column:1/-1}.dims.apret .dim{padding:3mm 4mm}.dims.apret .dim p{font-size:8.4pt}
.pie{display:flex;justify-content:space-between;align-items:flex-end;margin-top:auto;padding-top:5mm;font-size:8pt;color:#86868B}
.datos{display:flex;gap:7mm}.datos b{display:block;font:700 12pt "Inter Tight";color:#111}
h2{font:700 18pt/1.1 "Inter Tight";letter-spacing:-.025em;margin-bottom:4mm}
.sen{display:grid;gap:2.4mm}
.sen div{display:flex;gap:3mm;align-items:flex-start;background:rgba(255,255,255,.72);border:1px solid rgba(255,255,255,.9);border-color:#ECECEF;border-radius:4mm;padding:3mm 4mm}
.sen svg{flex:none;margin-top:.6mm}
.mr{display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin-top:7mm}
.mr>div{border-radius:5mm;padding:5mm}
.mito{background:#F0F0F2;color:#6E6E73}.mito p{text-decoration:line-through;text-decoration-color:rgba(0,0,0,.25);font:600 11pt/1.35 "Inter Tight"}
.real{background:#FFF1EA;border:1px solid #FFD9C7}.real p{font:600 11pt/1.35 "Inter Tight";color:#111}
.ej{margin-top:7mm}
.ej h3{font:italic 15pt "DM Serif",serif;color:#D94D1A;margin:-2mm 0 3mm}
.pasos{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}
.pasos div{position:relative;padding-top:10mm}
.pasos i{position:absolute;top:0;left:0;font:700 22pt/1 "Inter Tight";font-style:normal;color:#FF6B2C}
.pasos p{font-size:9.2pt;line-height:1.45}
.base{margin-top:5mm;font-size:8.4pt;color:#6E6E73;border-left:2px solid #FFD9C7;padding-left:3mm}
.cta{margin-top:auto;position:relative;overflow:hidden;border-radius:7mm;background:#111;color:#fff;padding:7mm 8mm;display:grid;grid-template-columns:1fr 44mm;gap:6mm;align-items:center}
.cta .luz{width:90mm;height:90mm;right:-20mm;top:-40mm;background:radial-gradient(circle,rgba(255,107,44,.75),rgba(255,107,44,0) 68%)}
.cta .eti{color:#FF9A6B}
.cta h2{font-size:19pt;margin-bottom:2.5mm}
.cta p{font-size:9.6pt;color:#D2D2D7;max-width:100mm}
.btn{display:inline-block;margin-top:4mm;background:#FF6B2C;color:#fff;font:700 10.4pt "Inter Tight";padding:3mm 5.5mm;border-radius:99px;text-decoration:none}
.url{display:block;margin-top:2.4mm;font-size:8pt;color:#86868B}
.yo{position:relative;text-align:center}
.yo img{width:30mm;height:30mm;border-radius:50%;object-fit:cover;object-position:50% 20%;border:2px solid rgba(255,255,255,.25)}
.yo b{display:block;margin-top:2mm;font:700 9.4pt "Inter Tight"}
.yo span{display:block;font-size:7.4pt;line-height:1.35;color:#A1A1A6}
`
const ok = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="11" fill="#FF6B2C"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
function html(t, g) {
  const n = g.dimensiones.length, link = `https://${SITIO}/tests/${t.id}`
  const etiq = g.etiqueta_dimensiones || (n === 1 ? 'dimensión que vas a conocer' : 'dimensiones que vas a conocer')
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Guía gratuita · ${esc(t.name)}</title><style>${CSS}</style></head><body>
<section class="pag"><div class="luz l1"></div><div class="luz l2"></div><div class="z">
  <div class="cab"><span><b>Hostify</b> Tests</span><span>Guía gratuita · 1 de 2</span></div>
  <div class="kick">${esc(t.kicker)}</div>
  <h1 class="${t.name.length > 34 ? 'largo' : ''}">${esc(t.name)}</h1>
  <p class="gancho">${esc(g.gancho)}</p>
  <div class="dos"><div><div class="eti">Qué es</div><p>${esc(g.que_es)}</p></div><div><div class="eti">Por qué importa</div><p>${esc(g.por_que)}</p></div></div>
  <div class="mide"><div class="fila"><div class="num">${n}</div><span>${esc(etiq)}</span></div>
    <div class="dims ${n % 2 && n < 4 ? 'c1' : n % 2 ? 'impar' : ''} ${n > 6 ? 'apret' : ''}">${g.dimensiones.map((d, i) => `<div class="dim"><i>${String(i + 1).padStart(2, '0')}</i><div><b>${esc(d.n)}</b><p>${esc(d.d)}</p></div></div>`).join('')}</div></div>
  <div class="pie"><div class="datos"><div><b>${esc(t.duration)}</b>duración</div><div><b>${t.people > 1 ? t.people + ' personas' : '1 persona'}</b>por acceso</div></div><span>${SITIO}</span></div>
</div></section>
<section class="pag"><div class="luz l2" style="left:auto;right:-50mm;bottom:auto;top:40mm"></div><div class="z">
  <div class="cab"><span><b>Hostify</b> Tests</span><span>${esc(t.name)} · 2 de 2</span></div>
  <div style="margin-top:11mm"><h2>Señales de que este tema es para ti</h2><div class="sen">${g.senales.map((s) => `<div>${ok}<p>${esc(s)}</p></div>`).join('')}</div></div>
  <div class="mr"><div class="mito"><div class="eti">El mito</div><p>${esc(g.mito)}</p></div><div class="real"><div class="eti" style="color:#D94D1A">La realidad</div><p>${esc(g.realidad)}</p></div></div>
  <div class="ej"><div class="eti">Pruébalo hoy · 5 minutos</div><h3>${esc(g.ejercicio.titulo)}</h3><div class="pasos">${g.ejercicio.pasos.map((p, i) => `<div><i>${i + 1}</i><p>${esc(p)}</p></div>`).join('')}</div></div>
  <p class="base">${esc(g.base)}</p>
  <div class="cta"><div class="luz"></div><div style="position:relative"><div class="eti">El siguiente paso</div><h2>Ahora imagina ver tu propio resultado, a detalle.</h2><p>${esc(g.con_el_test)}</p><a class="btn" href="${link}">${/taller/i.test(t.kicker) ? 'Empezar el taller' : 'Hacer el test'} · ${esc(t.duration)}</a><span class="url">${SITIO}/tests/${t.id}</span></div>
    <div class="yo"><img src="${FOTO}" alt=""><b>Michael Colmenares</b><span>Conferencista y creador de Hostify Tests</span></div></div>
</div></section></body></html>`
}
const ids = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(path.join(R, 'guias/contenido')).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5))
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'guias-')); let n = 0
for (const id of ids) {
  const t = CATALOG.find((x) => x.id === id); const f = path.join(R, 'guias/contenido', id + '.json')
  if (!t || !fs.existsSync(f)) { console.log('  sin datos:', id); continue }
  const g = JSON.parse(fs.readFileSync(f, 'utf8')); const h = path.join(tmp, id + '.html'); fs.writeFileSync(h, html(t, g)); if (process.env.GUIAS_HTML) { fs.mkdirSync(process.env.GUIAS_HTML, { recursive: true }); fs.copyFileSync(h, path.join(process.env.GUIAS_HTML, id + '.html')) }
  execFileSync(CHROME, ['--headless=new', '--no-sandbox', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${path.join(R, 'public/guias', id + '.pdf')}`, 'file://' + h], { stdio: 'ignore' }); n++
}
fs.rmSync(tmp, { recursive: true, force: true })
// Lista de guías que existen, para que la página solo ofrezca las que hay.
const hay = fs.readdirSync(path.join(R, 'public/guias')).filter((f) => f.endsWith('.pdf')).map((f) => f.slice(0, -4)).sort()
const ganchos = Object.fromEntries(hay.map((id) => { try { return [id, JSON.parse(fs.readFileSync(path.join(R, 'guias/contenido', id + '.json'), 'utf8')).gancho] } catch { return [id, ''] } }))
fs.writeFileSync(path.join(R, 'lib/guias.ts'), `// Generado por scripts/guias.mjs: no editar a mano.\nexport const GUIAS: Record<string, string> = ${JSON.stringify(ganchos, null, 2)}\n\nexport function guiaDe(id: string) {\n  return id in GUIAS ? \`/guias/\${id}.pdf\` : null\n}\n`)
console.log(n, 'guías generadas ·', hay.length, 'en total')
