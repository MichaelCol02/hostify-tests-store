// Presentación de una página para hoteles: public/presentacion-hoteles.pdf
import fs from 'fs'; import path from 'path'; import os from 'os'; import { fileURLToPath } from 'url'; import { execFileSync } from 'child_process'
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'); const b64 = (f) => fs.readFileSync(path.join(R, f)).toString('base64')
const CHROME = process.env.CHROME || ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => fs.existsSync(p))
const HOTELES = [['cotelco-santander', 'Cotelco Santander'], ['holiday-inn-bucaramanga-cacique', 'Holiday Inn Bucaramanga Cacique'], ['crowne-plaza-barranquilla', 'Crowne Plaza Barranquilla'], ['3c-hotels', '3C Hotels'], ['hotel-san-juan-internacional', 'Hotel San Juan Internacional'], ['hotel-ciudad-bonita', 'Hotel Ciudad Bonita'], ['hotel-la-triada', 'Hotel La Triada'], ['hotel-anaconda', 'Hotel Anaconda'], ['hotel-pauche', 'Hotel Pauché'], ['hostal-capullo-de-seda', 'Hostal Capullo de Seda']]
const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Hostify · Hospitalidad para hoteles</title><style>
@font-face{font-family:"Inter Tight";src:url(data:font/woff2;base64,${b64('guias/fuentes/InterTight.woff2')}) format("woff2");font-weight:100 900}
@font-face{font-family:"Manrope";src:url(data:font/woff2;base64,${b64('guias/fuentes/Manrope.woff2')}) format("woff2");font-weight:200 800}
@font-face{font-family:"DM Serif";src:url(data:font/woff2;base64,${b64('guias/fuentes/DMSerif-Italic.woff2')}) format("woff2");font-style:italic}
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Manrope,sans-serif;color:#111;font-size:10.4pt;line-height:1.5}
.pag{position:relative;width:210mm;height:297mm;overflow:hidden;background:#FBFBFD;display:flex;flex-direction:column}
.foto{position:relative;height:112mm;background:#111 url(data:image/jpeg;base64,${b64('public/michael-colmenares.jpg')}) center 22%/cover}
.foto:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,0) 35%,rgba(10,10,10,.88))}
.cab{position:absolute;top:12mm;left:16mm;right:16mm;z-index:2;display:flex;justify-content:space-between;font:700 7.6pt "Inter Tight";letter-spacing:.16em;text-transform:uppercase;color:#fff}
.cab b{color:#FF8A57}
.quien{position:absolute;left:16mm;right:16mm;bottom:9mm;z-index:2;color:#fff}
.quien h1{font:700 34pt/1 "Inter Tight";letter-spacing:-.035em}
.quien p{margin-top:2mm;font-size:9.6pt;color:rgba(255,255,255,.8)}
.cu{position:relative;flex:1;padding:0 16mm 12mm;display:flex;flex-direction:column}
.luz{position:absolute;width:140mm;height:140mm;right:-60mm;top:10mm;border-radius:50%;background:radial-gradient(circle,rgba(255,107,44,.3),rgba(255,107,44,0) 68%)}
.vid{position:relative;margin-top:-1mm;display:grid;grid-template-columns:auto auto 1fr;gap:8mm;align-items:end;padding-top:8mm}
.n{font:700 60pt/.8 "Inter Tight";letter-spacing:-.05em;color:#FF6B2C}.n small{font-size:26pt}
.nt{font:600 9.6pt/1.25 "Inter Tight";padding-bottom:1mm}.sep{display:flex;gap:4mm;align-items:flex-end}
.fr{font:italic 14.5pt/1.25 "DM Serif",serif;color:#2A2A2A;padding-bottom:.5mm}
.eti{font:700 7.6pt "Inter Tight";letter-spacing:.16em;text-transform:uppercase;color:#86868B;margin:7mm 0 2.5mm}
.txt{position:relative;color:#2A2A2A;max-width:172mm}
.logos{position:relative;display:grid;grid-template-columns:repeat(5,1fr);gap:2.5mm}
.logos div{background:#fff;border:1px solid #ECECEF;border-radius:4mm;height:19mm;display:flex;align-items:center;justify-content:center;padding:2.5mm}
.logos img{max-width:100%;max-height:100%;object-fit:contain}
.tres{position:relative;margin-bottom:5mm;display:grid;grid-template-columns:repeat(3,1fr);gap:3mm}
.tres div{background:rgba(255,255,255,.8);border:1px solid #ECECEF;border-radius:4mm;padding:3.5mm 4mm}
.tres b{display:block;font:700 10.4pt/1.2 "Inter Tight";margin-bottom:1mm}.tres p{font-size:8.6pt;line-height:1.4;color:#3a3a3c}
.cta{position:relative;margin-top:auto;overflow:hidden;border-radius:6mm;background:#111;color:#fff;padding:6mm 7mm;display:grid;grid-template-columns:auto 1fr;gap:7mm;align-items:center}
.cta .g{position:absolute;width:90mm;height:90mm;right:-25mm;top:-45mm;border-radius:50%;background:radial-gradient(circle,rgba(255,107,44,.7),rgba(255,107,44,0) 68%)}
.cta .n{font-size:54pt;position:relative}.cta h2{position:relative;font:700 15pt/1.15 "Inter Tight";letter-spacing:-.02em}
.cta p{position:relative;font-size:9pt;color:#D2D2D7;margin-top:1.5mm}.cta a{color:#FF9A6B;font-weight:700;text-decoration:none}
</style></head><body><section class="pag">
<div class="foto"><div class="cab"><span><b>Hostify</b> · Hospitalidad para hoteles</span><span>Presentación</span></div>
  <div class="quien"><h1>Michael Colmenares</h1><p>Comunicador social · Life coach de Unilead · Miembro del John Maxwell Team · Creador de Hostify</p></div></div>
<div class="cu"><div class="luz"></div>
  <div class="vid"><div class="sep"><div class="n">10<small>+</small></div><div class="nt">años en el<br>sector hotelero</div></div><div class="sep"><div class="n">4</div><div class="nt">años trabajando con<br>Cotelco Santander</div></div><p class="fr">El servicio se copia.<br>La hospitalidad se entrena.</p></div>
  <p class="eti">Quiénes somos</p>
  <p class="txt">En Hostify acompañamos a hoteles en el crecimiento y desarrollo de sus equipos y en su mercadeo comercial. Trabajamos de cerca con gerentes y con el personal de contacto, para que la hospitalidad no dependa de quién esté de turno.</p>
  <p class="eti">Con quiénes hemos trabajado en hotelería</p>
  <div class="logos">${HOTELES.map(([f, n]) => `<div><img src="data:image/jpeg;base64,${b64('public/clientes/' + f + '.jpg')}" alt="${n}"></div>`).join('')}</div>
  <p class="eti">Cómo podemos servirle a su hotel</p>
  <div class="tres"><div><b>Medir</b><p>El Hospitality Intelligence Index muestra en qué nivel de hospitalidad está cada persona del equipo.</p></div><div><b>Formar</b><p>Charlas y procesos de desarrollo para personal de contacto, jefes de área y gerencia.</p></div><div><b>Vender mejor</b><p>Mercadeo comercial pensado para hoteles, desde la experiencia de trabajar dentro del sector.</p></div></div>
  <div class="cta"><div class="g"></div><div class="n">5</div><div><h2>códigos de regalo para medir a su equipo, sin costo.</h2><p>Cada código abre un test completo de hospitalidad (15 a 20 minutos, desde el celular). Vienen en el correo que acompaña esta presentación. <a href="https://hostifycol.netlify.app/tests/hii">hostifycol.netlify.app/tests/hii</a></p></div></div>
</div></section></body></html>`
const tmp = path.join(os.tmpdir(), 'pres-hoteles.html'); fs.writeFileSync(tmp, html)
execFileSync(CHROME, ['--headless=new', '--no-sandbox', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${path.join(R, 'public/presentacion-hoteles.pdf')}`, 'file://' + tmp], { stdio: 'ignore' }); fs.rmSync(tmp); console.log('ok')
