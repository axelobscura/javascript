'use client'

import { useState } from 'react'
import type { TrendingSite } from '../../data/proyectos'

export default function TrendTile({ site }: { site: TrendingSite }) {
  const [imgOk, setImgOk] = useState(true)

  return (
    <a
      href={site.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden border border-js-rule bg-js-void transition-colors duration-300 hover:border-js-yellow/50"
    >
      <div
        className="relative aspect-[16/10] overflow-hidden"
        style={{ backgroundColor: site.accent }}
      >
        {!imgOk ? (
          <div
            className="absolute inset-0 flex items-end p-4"
            style={{
              background: `linear-gradient(145deg, ${site.accent}, #0d0d0d 70%)`,
            }}
          >
            <p className="font-display text-2xl font-black uppercase leading-none text-js-ink">
              {site.name}
            </p>
          </div>
        ) : (
          // Local capture in /public/proyectos — reliable vs remote screenshot APIs.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={site.image}
            alt={`${site.name} — ${site.trend}`}
            loading="lazy"
            onError={() => setImgOk(false)}
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          />
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-16 bg-gradient-to-t from-black/55 to-transparent" />
        <div
          className="absolute inset-x-0 bottom-0 z-[2] h-1.5"
          style={{ backgroundColor: site.accent }}
          aria-hidden
        />
      </div>

      <div className="flex flex-1 flex-col px-4 py-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: site.accent }}
            aria-hidden
          />
          <span className="font-display text-[10px] uppercase tracking-[0.22em] text-js-yellow">
            {site.trend}
          </span>
          <span className="text-[11px] text-js-muted">{site.year}</span>
        </div>
        <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-js-ink transition-colors group-hover:text-js-yellow">
          {site.name}
        </h3>
        <p className="mt-2 flex-1 text-xs font-light leading-relaxed text-js-muted">
          {site.note}
        </p>
        <span className="mt-4 font-display text-[10px] font-bold uppercase tracking-[0.2em] text-js-muted transition-colors group-hover:text-js-yellow">
          Visitar →
        </span>
      </div>
    </a>
  )
}
