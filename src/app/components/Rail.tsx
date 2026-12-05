'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { BsX } from 'react-icons/bs'
import Clock from './Clock'

export type NavCounts = Partial<Record<string, number>>

const secciones = [
  { href: '/', label: 'Portada' },
  { href: '/noticias', label: 'Noticias' },
  { href: '/articulos', label: 'Artículos' },
  { href: '/proyectos', label: 'Proyectos' },
  { href: '/cv', label: 'CV' },
  { href: '/contacto', label: 'Contacto' },
]

function pad(n: number) {
  return String(n).padStart(2, '0')
}

// The site menu. On desktop it is a fixed column that is always visible; below
// the `lg` breakpoint it becomes a drawer opened from the top bar.
export default function Rail({
  open,
  onClose,
  counts = {},
}: {
  open: boolean
  onClose: () => void
  counts?: NavCounts
}) {
  const pathname = usePathname()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <>
      <div
        aria-hidden
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-black/60 transition-opacity duration-500 lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <aside
        id="rail"
        aria-label="Navegación del sitio"
        className={`fixed inset-y-0 left-0 z-[70] flex w-[min(88vw,var(--sidebar-w))] flex-col overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden bg-js-yellow text-js-black transition-transform duration-500 ease-[var(--ease)] lg:z-50 lg:w-[var(--sidebar-w)] lg:translate-x-0 lg:transition-none ${
          open ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:shadow-none'
        }`}
      >
        <div className="px-5 pb-4 pt-5">
          <div className="flex items-start justify-between gap-3">
            <Link
              href="/"
              onClick={onClose}
              aria-label="JavaScript México — Portada"
              className="block min-w-0 flex-1 font-display text-[clamp(2.8rem,calc((var(--sidebar-w)-2.5rem)/2.7),6.25rem)] font-black uppercase leading-none tracking-tight"
            >
              JS México
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Cerrar menú"
              className="-mr-2 -mt-1 grid h-9 w-9 shrink-0 place-items-center lg:hidden"
            >
              <BsX className="text-3xl" />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-2 bg-black px-2.5 py-1.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-[rgb(var(--c-accent))]">
              <span className="h-2 w-2 animate-pulse bg-js-yellow" />
              En vivo
            </span>
            <Clock className="text-js-black" />
          </div>

          <p className="mt-5 font-serif text-base italic leading-snug">
            Las noticias JavaScript, en español, a cualquier hora.
          </p>
        </div>

        <nav aria-label="Secciones" className="border-t border-black">
          <ul>
            {secciones.map((item) => {
              const active = isActive(item.href)
              const count = counts[item.href]
              return (
                <li key={item.href} className="border-b border-black">
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between px-5 py-2 transition-colors duration-200 hover:bg-black hover:text-[rgb(var(--c-accent))] ${
                      active ? 'bg-black text-[rgb(var(--c-accent))]' : ''
                    }`}
                  >
                    <span className="font-display text-[2.55rem] font-bold uppercase leading-[1.1] tracking-tight">
                      {item.label}
                    </span>
                    {count ? (
                      <span className="font-display text-xs font-bold tabular-nums">
                        {pad(count)}
                      </span>
                    ) : null}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex flex-wrap gap-x-5 gap-y-1 px-5 pt-7 text-xs font-semibold">
          <Link
            href="/blog"
            onClick={onClose}
            className="underline underline-offset-2 hover:no-underline"
          >
            Blog
          </Link>
          <a
            href="mailto:axosar@gmail.com"
            className="underline underline-offset-2 hover:no-underline"
          >
            Email
          </a>
          <Link
            href="/cv"
            onClick={onClose}
            className="underline underline-offset-2 hover:no-underline"
          >
            Currículum
          </Link>
        </div>

        <div className="mt-auto bg-[#0d0d0d] px-5 pb-5 pt-6 text-[#f3f3ee]">
          <p className="font-display text-[1.75rem] font-bold uppercase leading-none text-[rgb(var(--c-accent))]">
            Escríbenos
          </p>
          <p className="mt-2.5 text-xs leading-relaxed text-[#a3a39b]">
            Propuestas de noticias, colaboraciones y consultoría técnica.
          </p>
          <Link
            href="/contacto"
            onClick={onClose}
            className="mt-4 flex items-center justify-between bg-js-yellow px-4 py-2.5 font-display text-sm font-extrabold uppercase tracking-[0.15em] text-js-black transition-opacity hover:opacity-90"
          >
            Ir a contacto <span aria-hidden>→</span>
          </Link>
          <p className="mt-4 text-[10px] text-[#a3a39b]">
            Noticias vía Currents, actualizadas cada 15 minutos.
          </p>
        </div>
      </aside>
    </>
  )
}
