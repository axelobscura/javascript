'use client'

import { useEffect, useState } from 'react'
import { BsMoon, BsSun } from 'react-icons/bs'

const STORAGE_KEY = 'jsm-theme'

export default function ThemeToggle({
  className = 'grid h-11 w-11 place-items-center text-js-ink transition-colors duration-300 hover:text-js-yellow',
}: {
  className?: string
}) {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    setDark(document.documentElement.getAttribute('data-theme') === 'dark')
  }, [])

  function toggle() {
    const next = !dark
    setDark(next)
    const root = document.documentElement
    if (next) {
      root.setAttribute('data-theme', 'dark')
    } else {
      root.removeAttribute('data-theme')
    }
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light')
    } catch {
      // Storage can be unavailable (private mode); the toggle still works.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label={dark ? 'Activar modo claro' : 'Activar modo oscuro'}
      className={className}
    >
      {dark ? <BsSun /> : <BsMoon />}
    </button>
  )
}
