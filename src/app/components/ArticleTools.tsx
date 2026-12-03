'use client'

import { useState } from 'react'

const SCALES = [0.9, 1, 1.15, 1.3]
const BODY_ID = 'articulo-cuerpo'

// Font-size and copy-link controls for the article body.
export default function ArticleTools() {
  const [step, setStep] = useState(1)
  const [copied, setCopied] = useState(false)

  function changeSize(delta: number) {
    const next = Math.min(SCALES.length - 1, Math.max(0, step + delta))
    setStep(next)
    document
      .getElementById(BODY_ID)
      ?.style.setProperty('--article-scale', String(SCALES[next]))
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard can be blocked; nothing else to do.
    }
  }

  const btn =
    'grid h-10 min-w-10 place-items-center border border-js-rule px-3 font-display text-sm text-js-ink transition-colors hover:border-js-yellow hover:text-js-yellow'

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => changeSize(-1)}
        aria-label="Texto más pequeño"
        disabled={step === 0}
        className={`${btn} disabled:opacity-40`}
      >
        A−
      </button>
      <button
        type="button"
        onClick={() => changeSize(1)}
        aria-label="Texto más grande"
        disabled={step === SCALES.length - 1}
        className={`${btn} disabled:opacity-40`}
      >
        A+
      </button>
      <button
        type="button"
        onClick={copyLink}
        aria-label="Copiar enlace"
        className={btn}
      >
        {copied ? 'Copiado' : 'Copiar enlace'}
      </button>
    </div>
  )
}
