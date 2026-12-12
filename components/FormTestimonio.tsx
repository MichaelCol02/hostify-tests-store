'use client'

import { useState } from 'react'

const RELACIONES = [
  'Una conferencia o charla',
  'Un taller o capacitación en mi empresa',
  'Un proceso de coaching',
  'Un test de Hostify',
  'Un evento de iglesia',
  'Otro',
]

/** Reduce la foto en el navegador: llega liviana y sin datos de ubicación. */
async function reducirFoto(archivo: File): Promise<string> {
  const url = URL.createObjectURL(archivo)
  try {
    const img = await new Promise<HTMLImageElement>((ok, mal) => {
      const i = new Image()
      i.onload = () => ok(i)
      i.onerror = mal
      i.src = url
    })
    const lado = 900
    const escala = Math.min(1, lado / Math.max(img.width, img.height))
    const c = document.createElement('canvas')
    c.width = Math.round(img.width * escala)
    c.height = Math.round(img.height * escala)
    c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
    return c.toDataURL('image/jpeg', 0.84)
  } finally {
    URL.revokeObjectURL(url)
  }
}

const campo =
  'mt-2 w-full rounded-2xl border-0 bg-ink-100 px-4 py-3 text-[15px] text-ink outline-none ring-1 ring-black/[0.06] transition focus:bg-white focus:ring-2 focus:ring-brand'

export default function FormTestimonio() {
  const [f, setF] = useState({
    nombre: '', ciudad: '', cargo: '', relacion: '', detalle: '', antes: '', testimonio: '', contacto: '',
  })
  const [estrellas, setEstrellas] = useState(5)
  const [foto, setFoto] = useState<string | null>(null)
  const [publicarNombre, setPublicarNombre] = useState(true)
  const [publicarFoto, setPublicarFoto] = useState(true)
  const [estado, setEstado] = useState<'inicial' | 'enviando' | 'listo' | 'error'>('inicial')
  const [aviso, setAviso] = useState('')

  const poner = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: e.target.value })

  const elegirFoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const a = e.target.files?.[0]
    if (!a) return
    if (!a.type.startsWith('image/')) return setAviso('Elige una imagen (JPG o PNG).')
    try {
      setFoto(await reducirFoto(a))
      setAviso('')
    } catch {
      setAviso('No pudimos leer esa foto. Prueba con otra.')
    }
  }

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!f.nombre.trim()) return setAviso('Escribe tu nombre.')
    if (f.testimonio.trim().length < 20) return setAviso('Cuéntanos un poco más en tu testimonio (al menos dos líneas).')
    setEstado('enviando')
    setAviso('')
    try {
      const res = await fetch('/api/testimonio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, estrellas, foto, publicarNombre, publicarFoto }),
      })
      setEstado(res.ok ? 'listo' : 'error')
    } catch {
      setEstado('error')
    }
  }

  if (estado === 'listo') {
    return (
      <div className="mx-auto max-w-xl rounded-[2.5rem] bg-white px-6 py-16 text-center shadow-lift ring-1 ring-black/[0.05] sm:px-12">
        <h1 className="text-3xl font-semibold tracking-tightest sm:text-4xl">¡Gracias de corazón!</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-ink-500">
          Tu testimonio llegó. Lo voy a leer con calma, y si lo publico será tal como lo autorizaste.
        </p>
        <p className="mt-6 font-semibold">Michael Colmenares</p>
      </div>
    )
  }

  return (
    <div className="relative mx-auto max-w-2xl overflow-hidden rounded-[2.5rem] bg-white px-6 py-12 shadow-lift ring-1 ring-black/[0.05] sm:px-12 sm:py-14">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[80%] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />
      <div className="relative">
        <p className="eyebrow">Tu experiencia</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tightest sm:text-4xl">¿Qué te dejó trabajar conmigo?</h1>
        <p className="mt-3 text-ink-500">
          Gracias por tomarte unos minutos. Tu testimonio ayuda a que más personas y empresas se animen a crecer. Escribe
          como hablas: no tiene que ser perfecto, tiene que ser tuyo.
        </p>

        <form onSubmit={enviar} className="mt-10 space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-medium text-ink-700">
              Tu nombre *
              <input className={campo} value={f.nombre} onChange={poner('nombre')} maxLength={80} autoComplete="name" />
            </label>
            <label className="block text-sm font-medium text-ink-700">
              Ciudad
              <input className={campo} value={f.ciudad} onChange={poner('ciudad')} maxLength={80} placeholder="Bucaramanga" />
            </label>
          </div>
          <label className="block text-sm font-medium text-ink-700">
            ¿A qué te dedicas?
            <input className={campo} value={f.cargo} onChange={poner('cargo')} maxLength={120} placeholder="Ej.: Gerente comercial en Eproalco" />
          </label>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-medium text-ink-700">
              ¿Cómo conociste mi trabajo?
              <select className={campo} value={f.relacion} onChange={poner('relacion')}>
                <option value="">Elige una opción</option>
                {RELACIONES.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium text-ink-700">
              ¿Cuál? (evento, empresa o test)
              <input className={campo} value={f.detalle} onChange={poner('detalle')} maxLength={160} />
            </label>
          </div>
          <label className="block text-sm font-medium text-ink-700">
            ¿Cómo estabas antes? <span className="font-normal text-ink-400">(opcional)</span>
            <textarea className={`${campo} min-h-[90px]`} value={f.antes} onChange={poner('antes')} maxLength={600} placeholder="Qué te preocupaba, qué te costaba, qué buscabas…" />
          </label>
          <label className="block text-sm font-medium text-ink-700">
            Tu testimonio *
            <span className="mt-1 block font-normal text-ink-400">Qué cambió en ti o en tu equipo, qué te llevaste, y a quién se lo recomendarías.</span>
            <textarea className={`${campo} min-h-[150px]`} value={f.testimonio} onChange={poner('testimonio')} maxLength={1500} />
            <span className="mt-1 block text-right text-xs font-normal text-ink-400">{f.testimonio.length} / 1500</span>
          </label>

          <fieldset>
            <legend className="text-sm font-medium text-ink-700">Tu calificación</legend>
            <div className="mt-2 flex gap-1.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" onClick={() => setEstrellas(n)} aria-label={`${n} de 5`} className="text-3xl leading-none transition hover:scale-110">
                  <span className={n <= estrellas ? 'text-brand' : 'text-ink-300'}>★</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div>
            <p className="text-sm font-medium text-ink-700">
              Tu foto <span className="font-normal text-ink-400">(opcional, se ve mejor una foto de tu cara con buena luz)</span>
            </p>
            <div className="mt-3 flex items-center gap-4">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full bg-ink-100 ring-1 ring-black/[0.06]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {foto && <img src={foto} alt="Tu foto" className="h-full w-full object-cover" />}
              </div>
              <label className="btn-ghost cursor-pointer px-5 py-2.5 text-sm">
                {foto ? 'Cambiar foto' : 'Subir foto'}
                <input type="file" accept="image/*" onChange={elegirFoto} className="sr-only" />
              </label>
            </div>
          </div>

          <label className="block text-sm font-medium text-ink-700">
            WhatsApp o correo <span className="font-normal text-ink-400">(opcional, no se publica: es por si necesito confirmar algo)</span>
            <input className={campo} value={f.contacto} onChange={poner('contacto')} maxLength={120} />
          </label>

          <div className="space-y-3 rounded-3xl bg-ink-100 p-5 text-[15px] text-ink-700">
            <label className="flex items-start gap-3">
              <input type="checkbox" checked={publicarNombre} onChange={(e) => setPublicarNombre(e.target.checked)} className="mt-1 h-4 w-4 accent-brand" />
              <span>Autorizo publicar mi testimonio con mi nombre, ciudad y cargo en la página y redes de Hostify y Michael Colmenares.</span>
            </label>
            <label className="flex items-start gap-3">
              <input type="checkbox" checked={publicarFoto} onChange={(e) => setPublicarFoto(e.target.checked)} className="mt-1 h-4 w-4 accent-brand" />
              <span>Autorizo publicar mi foto junto al testimonio.</span>
            </label>
            <p className="text-xs text-ink-400">Si no marcas la primera, tu testimonio se publica solo con tus iniciales.</p>
          </div>

          {aviso && <p className="text-sm text-red-600">{aviso}</p>}
          {estado === 'error' && <p className="text-sm text-red-600">No pudimos enviarlo. Revisa tu conexión e inténtalo otra vez.</p>}
          <button type="submit" disabled={estado === 'enviando'} className="btn-primary w-full py-4 text-base">
            {estado === 'enviando' ? 'Enviando…' : 'Enviar mi testimonio'}
          </button>
        </form>
      </div>
    </div>
  )
}
