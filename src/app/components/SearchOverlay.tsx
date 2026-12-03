'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { BsX } from 'react-icons/bs'

const sugerencias = ['React', 'Next.js', 'Node.js', 'npm', 'TypeScript', 'Bun']

export default function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Buscar en noticias"
      aria-hidden={!open}
      className={`fixed inset-0 z-[80] flex flex-col bg-js-void/95 px-5 pt-28 backdrop-blur-md transition-opacity duration-500 md:px-8 ${
        open ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar búsqueda"
        className="absolute right-5 top-5 grid h-11 w-11 place-items-center text-js-ink transition-colors hover:text-js-yellow md:right-8"
      >
        <BsX className="text-3xl" />
      </button>

      <form
        action="/noticias"
        method="get"
        role="search"
        onSubmit={onClose}
        className="mx-auto w-full max-w-4xl"
      >
        <label
          htmlFor="busqueda"
          className="font-display text-xs uppercase tracking-[0.35em] text-js-yellow"
        >
          Buscar en noticias
        </label>
        <input
          ref={inputRef}
          id="busqueda"
          name="q"
          type="search"
          autoComplete="off"
          placeholder="Escribe un tema, framework o fuente."
          className="mt-4 w-full border-b-2 border-js-rule bg-transparent pb-4 font-display text-4xl font-bold text-js-ink placeholder:text-js-muted/60 focus:border-js-yellow focus:outline-none sm:text-6xl"
        />
        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-js-muted">
          <span className="font-display text-[11px] uppercase tracking-[0.25em]">
            Prueba:
          </span>
          {sugerencias.map((term) => (
            <Link
              key={term}
              href={`/noticias?q=${encodeURIComponent(term)}`}
              onClick={onClose}
              className="border border-js-rule px-3 py-1 transition-colors hover:border-js-yellow hover:text-js-yellow"
            >
              {term}
            </Link>
          ))}
        </div>
      </form>
    </div>
  )
}
