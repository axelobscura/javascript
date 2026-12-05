import Link from 'next/link'

const linkClass =
  'transition-colors duration-300 hover:text-js-yellow'

const secciones = [
  { href: '/noticias', label: 'Noticias' },
  { href: '/articulos', label: 'Artículos' },
  { href: '/proyectos', label: 'Proyectos' },
  { href: '/blog', label: 'Blog' },
]

const sitio = [
  { href: '/', label: 'Inicio' },
  { href: '/cv', label: 'CV' },
  { href: '/contacto', label: 'Contacto' },
]

export default function FooterInterno() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-js-rule bg-js-void">
      <div className="mx-auto max-w-6xl px-5 pt-14 md:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h5 className="font-display text-[11px] uppercase tracking-[0.3em] text-js-yellow">
              Secciones
            </h5>
            <ul className="mt-4 space-y-2 text-sm text-js-muted">
              {secciones.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-display text-[11px] uppercase tracking-[0.3em] text-js-yellow">
              Sitio
            </h5>
            <ul className="mt-4 space-y-2 text-sm text-js-muted">
              {sitio.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-display text-[11px] uppercase tracking-[0.3em] text-js-yellow">
              Contacto
            </h5>
            <ul className="mt-4 space-y-2 text-sm text-js-muted">
              <li>
                <a href="mailto:servicios@javascript.com.mx" className={linkClass}>
                  servicios@javascript.com.mx
                </a>
              </li>
              <li>Ciudad de México, MX</li>
            </ul>
          </div>

          <div>
            <h5 className="font-display text-[11px] uppercase tracking-[0.3em] text-js-yellow">
              Fuente
            </h5>
            <p className="mt-4 text-sm font-light leading-relaxed text-js-muted">
              Noticias de la API de Currents, con enlace a cada fuente original.
              Se actualizan cada 15 minutos.
            </p>
          </div>
        </div>

        <div className="mt-12 border border-js-rule p-5 text-sm text-js-muted">
          <b className="mr-3 font-display text-[11px] uppercase tracking-[0.3em] text-js-ink">
            Correcciones
          </b>
          Si detectas un error en una nota, escríbenos desde la página de
          contacto y lo corregimos.
        </div>

        <p
          aria-hidden
          className="mt-14 select-none overflow-hidden text-center font-display text-[clamp(4rem,20vw,16rem)] font-black uppercase leading-[0.8] tracking-tight text-js-rule"
        >
          JS México
        </p>

        <div className="flex flex-col gap-4 pb-8 pt-6 text-xs text-js-muted md:flex-row md:items-center md:justify-between">
          <span>© {year} JavaScript México. Hecho en CDMX.</span>
          <nav aria-label="Legal" className="flex gap-5">
            <Link href="/" className={linkClass}>
              Inicio
            </Link>
            <Link href="/contacto" className={linkClass}>
              Contacto
            </Link>
            <Link href="/cv" className={linkClass}>
              CV
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
