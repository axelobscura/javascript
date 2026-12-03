'use client'

import { useEffect, useState } from 'react'
import { BsMoon, BsSun } from 'react-icons/bs'

const STORAGE_KEY = 'jsm-theme'

export default function ThemeToggle({
  className = 'grid h-11 w-11 place-items-center text-js-ink transition-colors duration-300 hover:text-js-yellow',
}: {
  className?: string
}) {
  // Dark is the default; the light theme is opt-in via data-theme="light".
  const [light, setLight] = useState(false)

  useEffect(() => {
    setLight(document.documentElement.getAttribute('data-theme') === 'light')
  }, [])

  function toggle() {
    const next = !light
    setLight(next)
    const root = document.documentElement
    if (next) {
      root.setAttribute('data-theme', 'light')
    } else {
      root.removeAttribute('data-theme')
    }
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'light' : 'dark')
    } catch {
      // Storage can be unavailable (private mode); the toggle still works.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={light}
      aria-label={light ? 'Activar modo oscuro' : 'Activar modo claro'}
      className={className}
    >
      {light ? <BsMoon /> : <BsSun />}
    </button>
  )
}
