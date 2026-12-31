'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

/** Marca que deja el botón «¿Olvidaste tu contraseña?» para que, al entrar con el
 *  enlace del correo, el panel invite a crear una contraseña nueva. */
export const AVISO_CLAVE = 'ht_olvide_clave'

/** Crear o cambiar la contraseña desde el panel. Quien la olvidó entra con el enlace
 *  que le llega al correo y la define aquí: nadie puede ver la contraseña anterior. */
export default function CambiarClave({ email }: { email: string }) {
  const [clave, setClave] = useState('')
  const [ver, setVer] = useState(false)
  const [vino, setVino] = useState(false)
  const [estado, setEstado] = useState<'inicial' | 'guardando' | 'lista' | 'error'>('inicial')

  useEffect(() => {
    try {
      setVino(localStorage.getItem(AVISO_CLAVE) === '1' || window.location.hash === '#clave')
    } catch {}
  }, [])

  const guardar = async (e: React.FormEvent) => {
    e.preventDefault()
    setEstado('guardando')
    const { error } = await supabase.auth.updateUser({ password: clave })
    if (error) {
      setEstado('error')
      return
    }
    try {
      localStorage.removeItem(AVISO_CLAVE)
    } catch {}
    setClave('')
    setEstado('lista')
  }

  return (
    <div className={`rounded-4xl bg-white p-6 shadow-soft ring-1 sm:p-8 ${vino && estado !== 'lista' ? 'ring-2 ring-brand' : 'ring-black/[0.05]'}`}>
      {estado === 'lista' ? (
        <p className="rounded-2xl bg-brand-soft px-4 py-3 text-sm text-brand-deep">
          Listo. Desde ahora entras con {email} y tu contraseña nueva, en cualquier dispositivo.
        </p>
      ) : (
        <form onSubmit={guardar} className="max-w-md">
          <p className="text-base text-ink-500">
            {vino
              ? 'Ya entraste con el enlace de tu correo. Escribe una contraseña nueva y queda guardada.'
              : 'Escribe una contraseña nueva. La anterior deja de servir.'}
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <input
              type={ver ? 'text' : 'password'}
              value={clave}
              onChange={(e) => setClave(e.target.value)}
              className="field"
              placeholder="Contraseña nueva (mínimo 6)"
              autoComplete="new-password"
              minLength={6}
              required
            />
            <button type="submit" disabled={estado === 'guardando'} className="btn-dark shrink-0 px-6 py-3.5">
              {estado === 'guardando' ? 'Guardando…' : 'Guardar'}
            </button>
          </div>
          <label className="mt-3 flex items-center gap-2 text-sm text-ink-500">
            <input type="checkbox" checked={ver} onChange={(e) => setVer(e.target.checked)} /> Mostrar lo que escribo
          </label>
          {estado === 'error' && (
            <p className="mt-3 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
              No pudimos guardarla. Intenta de nuevo o escríbenos por WhatsApp.
            </p>
          )}
        </form>
      )}
    </div>
  )
}
