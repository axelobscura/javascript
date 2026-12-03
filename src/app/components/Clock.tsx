'use client'

import { useEffect, useState } from 'react'

const formatter = new Intl.DateTimeFormat('es-MX', {
  timeZone: 'America/Mexico_City',
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

export default function Clock({
  className = 'text-js-muted',
}: {
  className?: string
}) {
  const [label, setLabel] = useState('')

  useEffect(() => {
    const tick = () => setLabel(formatter.format(new Date()))
    tick()
    const id = window.setInterval(tick, 30_000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <time
      suppressHydrationWarning
      className={`font-body text-[11px] font-semibold tabular-nums ${className}`}
    >
      {label || 'Ciudad de México'}
    </time>
  )
}
