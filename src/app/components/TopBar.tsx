'use client'

import Link from 'next/link'
import { BsList, BsSearch } from 'react-icons/bs'
import ThemeToggle from './ThemeToggle'

const iconButton =
  'grid h-[var(--topbar-h)] w-10 shrink-0 place-items-center text-[#f3f3ee] transition-colors duration-300 hover:text-[rgb(var(--c-accent))]'

// Black bar pinned to the top of the page column: breaking ticker on the left,
// utilities on the right. On mobile it also holds the menu button.
export default function TopBar({
  ticker,
  menuOpen,
  onMenu,
  onSearch,
}: {
  ticker: React.ReactNode
  menuOpen: boolean
  onMenu: () => void
  onSearch: () => void
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex h-[var(--topbar-h)] items-stretch bg-[#0d0d0d] text-[#f3f3ee] lg:left-[calc(var(--sidebar-w)+var(--vtape-w))]">
      <button
        type="button"
        onClick={onMenu}
        aria-label="Abrir menú"
        aria-expanded={menuOpen}
        aria-controls="rail"
        className="grid w-11 shrink-0 place-items-center bg-js-yellow text-xl text-js-black lg:hidden"
      >
        <BsList />
      </button>

      {ticker}

      <div className="flex shrink-0 items-center gap-1 pl-3 pr-3 md:gap-4 md:pr-0">
        <button
          type="button"
          onClick={onSearch}
          aria-label="Buscar"
          className={iconButton}
        >
          <BsSearch />
        </button>
        <ThemeToggle className={iconButton} />
        <Link
          href="/blog"
          className="hidden text-xs font-semibold transition-colors hover:text-[rgb(var(--c-accent))] xl:block"
        >
          Blog
        </Link>
        <Link
          href="/proyectos"
          className="hidden text-xs font-semibold transition-colors hover:text-[rgb(var(--c-accent))] md:block"
        >
          Proyectos
        </Link>
        <Link
          href="/contacto"
          className="hidden h-full items-center bg-js-yellow px-5 font-display text-sm font-extrabold uppercase tracking-[0.14em] text-js-black transition-opacity hover:opacity-90 md:flex"
        >
          Escríbenos
        </Link>
      </div>
    </header>
  )
}
