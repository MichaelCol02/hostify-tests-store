import Link from 'next/link'
import Logo from './Logo'
import { publicados } from '@/lib/catalog'
import { WHATSAPP_NUMBER, whatsappLink } from '@/lib/contact'
import { MONEDA, PASARELA } from '@/lib/pricing'
import { TONOS, familiaDe } from '@/lib/tonos'

function ContactLink() {
  if (!WHATSAPP_NUMBER) return null
  return (
    <li>
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-ink-500 transition hover:text-ink">
        WhatsApp
      </a>
    </li>
  )
}

export default function Footer() {
  // Los tests agrupados por familia, cada una con su color.
  const tests = publicados()
  const grupos = (Object.keys(TONOS) as (keyof typeof TONOS)[])
    .map((k) => ({ ...TONOS[k], tests: tests.filter((t) => familiaDe(t.id) === k) }))
    .filter((g) => g.tests.length > 0)
  return (
    <footer className="mt-auto border-t border-black/[0.06] bg-ink-50">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-6">
        <div className="sm:col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-500">
            Tests profundos para conocerte a ti y a los que amas: tu pareja, tus hijos y tu equipo.
          </p>
        </div>
        <div className="sm:col-span-2 lg:col-span-2">
          <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-400">Tests</h4>
          <div className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {grupos.map((g) => (
              <div key={g.nombre}>
                <p className="flex items-center gap-2 text-xs font-semibold" style={{ color: g.texto }}>
                  <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: g.c }} />
                  {g.nombre}
                </p>
                <ul className="mt-2 space-y-2 text-sm">
                  {g.tests.map((t) => (
                    <li key={t.id}>
                      <Link href={`/tests/${t.id}`} className="text-ink-500 transition hover:text-ink">
                        {t.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-400">Hostify</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/precios" className="text-ink-500 transition hover:text-ink">Precios</Link></li>
            <li><Link href="/guias" className="text-ink-500 transition hover:text-ink">Guías gratuitas</Link></li>
            <li><Link href="/crecimiento" className="text-ink-500 transition hover:text-ink">Crecimiento gratis</Link></li>
            <li><Link href="/dashboard" className="text-ink-500 transition hover:text-ink">Mi panel</Link></li>
            <ContactLink />
            <li><a href="mailto:michael2colmenares@gmail.com" className="text-ink-500 transition hover:text-ink">Correo</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-400">Legal</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/legal/terminos" className="text-ink-500 transition hover:text-ink">Términos y condiciones</Link></li>
            <li><Link href="/legal/fuentes" className="text-ink-500 transition hover:text-ink">Fuentes y reconocimientos</Link></li>
            <li><Link href="/legal/privacidad" className="text-ink-500 transition hover:text-ink">Tratamiento de datos</Link></li>
            <li><Link href="/legal/reembolsos" className="text-ink-500 transition hover:text-ink">Reembolsos</Link></li>
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-col gap-2 border-t border-black/[0.06] py-6 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Hostify. Todos los derechos reservados.</p>
        <p>Pagos seguros con {PASARELA} · Precios en {MONEDA}</p>
      </div>
    </footer>
  )
}
