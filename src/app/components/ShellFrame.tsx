'use client'

import { Fragment, useState } from 'react'
import Rail, { type NavCounts } from './Rail'
import SearchOverlay from './SearchOverlay'
import TopBar from './TopBar'

const tapeWords = [
  'Noticias',
  'JavaScript',
  'Ideas',
  'Abierto todo el día',
  'JS México',
  'En español',
]

// Each half of the loop must be taller than the tallest screen, otherwise the
// text leaves an empty gap at one end. 5 repeats of the words cover ~2700px.
const REPEATS = 5

function VerticalTape() {
  const run = Array.from({ length: REPEATS }).flatMap(() => tapeWords)
  const half = (
    <div>
      {run.map((word, i) => (
        <Fragment key={i}>
          <span>{word}</span>
          <i />
        </Fragment>
      ))}
    </div>
  )

  return (
    <div className="vtape hidden place-items-center lg:grid" aria-hidden>
      <div className="vtape-in">
        {half}
        {half}
      </div>
    </div>
  )
}

// Client frame that owns the menu/search state: fixed sidebar + vertical tape
// on the left, and the page column (top bar + content) pushed to the right.
export default function ShellFrame({
  ticker,
  counts,
  children,
}: {
  ticker: React.ReactNode
  counts: NavCounts
  children: React.ReactNode
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <>
      <Rail
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        counts={counts}
      />
      <VerticalTape />
      <div className="flex min-h-screen flex-col pt-[var(--topbar-h)] lg:pl-[calc(var(--sidebar-w)+var(--vtape-w))]">
        <TopBar
          ticker={ticker}
          menuOpen={menuOpen}
          onMenu={() => setMenuOpen(true)}
          onSearch={() => setSearchOpen(true)}
        />
        {children}
      </div>
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
