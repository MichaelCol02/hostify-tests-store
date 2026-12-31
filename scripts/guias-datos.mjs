// Junta el contenido de cada guía y su mini-test en lib/guias-datos.json,
// que es lo que leen las páginas /guias/<id>. Uso: node scripts/guias-datos.mjs
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const dir = path.join(raiz, 'guias')
const out = {}
let faltan = []
for (const f of fs.readdirSync(path.join(dir, 'contenido')).filter((x) => x.endsWith('.json')).sort()) {
  const id = f.replace(/\.json$/, '')
  const guia = JSON.parse(fs.readFileSync(path.join(dir, 'contenido', f), 'utf8'))
  const pm = path.join(dir, 'mini', f)
  const mini = fs.existsSync(pm) ? JSON.parse(fs.readFileSync(pm, 'utf8')) : null
  if (!mini) faltan.push(id)
  else validar(id, mini)
  out[id] = { guia, mini }
}
fs.writeFileSync(path.join(raiz, 'lib', 'guias-datos.json'), JSON.stringify(out))
console.log(`${Object.keys(out).length} guías · ${Object.keys(out).length - faltan.length} con mini-test${faltan.length ? ' · sin mini-test: ' + faltan.join(', ') : ''}`)

function validar(id, m) {
  const mal = (t) => { throw new Error(`mini ${id}: ${t}`) }
  if (!['perfil', 'nivel'].includes(m.tipo)) mal('tipo')
  if (m.preguntas?.length !== 5) mal('deben ser 5 preguntas')
  for (const p of m.preguntas) {
    if (p.opciones.length < 3 || p.opciones.length > 4) mal('opciones')
    for (const o of p.opciones) {
      if (m.tipo === 'perfil' && !m.resultados.some((r) => r.k === o.k)) mal('clave sin resultado: ' + o.k)
      if (m.tipo === 'nivel' && ![0, 1, 2, 3].includes(o.p)) mal('puntos')
    }
  }
  if (m.tipo === 'nivel') {
    const mins = m.resultados.map((r) => r.min)
    if (mins.length !== 3 || mins[0] !== 0 || !(mins[1] > 0 && mins[2] > mins[1] && mins[2] <= 15)) mal('bandas')
  }
}
