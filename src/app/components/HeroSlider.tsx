'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { BsArrowLeft, BsArrowRight } from 'react-icons/bs'
import type { Noticia } from '../../lib/noticias'

// Full-bleed, black-and-white hero from the Kiosk reference: the photo fills the
// main column, with the headline, deck and byline over a dark gradient. The
// counter and arrows step through the top stories.

const FALLBACK_TITLE = 'El hub de noticias JavaScript en español'
const FALLBACK_DECK =
  'Frameworks, herramientas y tendencias del ecosistema, filtrado para la comunidad hispanohablante.'

function headlineSize(text: string) {
  if (text.length > 110) return 'text-[clamp(2rem,4.2vw,3.8rem)]'
  if (text.length > 70) return 'text-[clamp(2.4rem,5vw,4.6rem)]'
  return 'text-[clamp(2.8rem,6.4vw,6rem)]'
}

const pad = (n: number) => String(n).padStart(2, '0')

const arrowBtn =
  'grid h-12 w-12 place-items-center border border-[#f3f3ee]/60 text-[#f3f3ee] transition-colors duration-300 hover:border-js-yellow hover:bg-js-yellow hover:text-js-black'

export default function HeroSlider({ items }: { items: Noticia[] }) {
  const [index, setIndex] = useState(0)
  const total = items.length
  const current = total > 0 ? items[index] : null

  function step(delta: number) {
    setIndex((i) => (i + delta + total) % total)
  }

  return (
    <section className="relative isolate flex min-h-[calc(100vh-var(--topbar-h))] overflow-hidden bg-[#0d0d0d] text-[#f3f3ee]">
      {current?.imagen ? (
        // External news images; plain <img> avoids remote domain config.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={current.id}
          src={current.imagen}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover grayscale contrast-110"
        />
      ) : (
        <div className="absolute inset-0 -z-10 grid place-items-center bg-[#0d0d0d]">
          <Image
            src="/javascript-logo.svg"
            alt=""
            width={320}
            height={320}
            priority
            className="h-1/2 w-auto max-w-[50%] opacity-90"
          />
        </div>
      )}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-black/40 bg-gradient-to-t from-black via-black/60 to-black/25"
      />

      <div className="grid w-full items-end gap-10 px-6 pb-12 pt-32 sm:px-10 lg:grid-cols-[1fr_auto] lg:px-12">
        <div className="max-w-[40rem]" aria-live="polite">
          {current ? (
            <div key={current.id} className="animate-fade-up">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em]">
                <span className="bg-js-yellow px-2 py-1 font-display font-bold text-js-black">
                  {current.categoria}
                </span>
                <span className="text-[#f3f3ee]/80">{current.fecha}</span>
              </div>

              <h1
                className={`mt-5 font-display font-black uppercase leading-[0.88] tracking-tight ${headlineSize(
                  current.titulo
                )}`}
              >
                <Link
                  href={`/noticias/${current.slug}`}
                  className="line-clamp-4 transition-colors hover:text-js-yellow"
                >
                  {current.titulo}
                </Link>
              </h1>

              <p className="mt-5 line-clamp-3 max-w-xl font-serif text-[1.05rem] leading-relaxed text-[#f3f3ee]/85">
                {current.resumen}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                <p className="text-[11px] text-[#f3f3ee]/70">
                  <span className="font-bold text-[#f3f3ee]">
                    {current.fuente}
                  </span>
                  {current.autor ? ` | ${current.autor}` : null}
                </p>
                <Link
                  href={`/noticias/${current.slug}`}
                  className="bg-js-yellow px-6 py-3.5 font-display text-sm font-extrabold uppercase tracking-[0.14em] text-js-black transition-transform duration-300 hover:scale-[1.03]"
                >
                  Leer la nota →
                </Link>
              </div>
            </div>
          ) : (
            <div className="animate-fade-up">
              <h1 className="font-display text-[clamp(2.8rem,6.4vw,6rem)] font-black uppercase leading-[0.88] tracking-tight">
                {FALLBACK_TITLE}
              </h1>
              <p className="mt-5 max-w-xl font-serif text-[1.05rem] leading-relaxed text-[#f3f3ee]/85">
                {FALLBACK_DECK}
              </p>
              <Link
                href="/noticias"
                className="mt-6 inline-flex bg-js-yellow px-6 py-3.5 font-display text-sm font-extrabold uppercase tracking-[0.14em] text-js-black"
              >
                Ver noticias →
              </Link>
            </div>
          )}
        </div>

        {total > 0 ? (
          <div className="flex items-end gap-6">
            <p className="font-display text-6xl font-black leading-none tabular-nums sm:text-7xl">
              {pad(index + 1)}
              <span className="text-[#f3f3ee]/40">
                {' '}
                — {pad(total)}
              </span>
            </p>
            {total > 1 ? (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Nota anterior"
                  className={arrowBtn}
                >
                  <BsArrowLeft />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Nota siguiente"
                  className={arrowBtn}
                >
                  <BsArrowRight />
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  )
}
