import { Fragment } from 'react'

// Splits a headline into words that animate in one after another.
// Text content stays intact for screen readers and SEO.
export default function SplitText({ text }: { text: string }) {
  const words = text.split(' ')
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          {i > 0 ? ' ' : null}
          <span
            className="split-word"
            style={{ '--i': i } as React.CSSProperties}
          >
            {word}
          </span>
        </Fragment>
      ))}
    </>
  )
}
