import type { Metadata } from 'next'
import { CATALOG } from '@/lib/catalog'
import { AVISO_AUTOR, AVISO_USO, FUENTES } from '@/lib/creditos'
import { EMPRESA } from '@/lib/legal'

export const metadata: Metadata = {
  title: 'Fuentes y reconocimientos — Hostify Tests',
  description: 'Los autores, modelos y libros en los que se apoyan los tests de Hostify.',
}

export default function FuentesPage() {
  return (
    <>
      <p className="eyebrow">Legal</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tightest sm:text-5xl">Fuentes y reconocimientos</h1>
      <p className="mt-4 text-sm text-ink-400">Última actualización: enero de 2027</p>
      <p>
        Varios tests se apoyan en el trabajo de otros autores. Aquí reconocemos a cada uno. Hostify no está afiliado a
        ellos, a sus editoriales ni a sus organizaciones, ni cuenta con su aval. Los nombres, libros y marcas citados
        pertenecen a sus titulares.
      </p>
      {CATALOG.filter((t) => FUENTES[t.id]).map((t) => (
        <section key={t.id}>
          <h2>{t.name}</h2>
          <p>{FUENTES[t.id]}.</p>
        </section>
      ))}
      <h2>Aviso de autor</h2>
      <p>{AVISO_AUTOR}</p>
      <p>{AVISO_USO}</p>
      <h2>¿Eres titular de un derecho?</h2>
      <p>
        Si crees que algún contenido afecta una obra o marca tuya, escribe a {EMPRESA.correo} con la obra y el lugar
        donde aparece. Lo revisaremos.
      </p>
    </>
  )
}
