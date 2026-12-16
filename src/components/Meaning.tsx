import { useRef, type CSSProperties } from 'react'
import { values } from '../content/site'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { Branch } from './Branch'

/* Strands that wind together into one trunk. x offsets from centre. */
const strands = [
  { d: 'M60 0C52 70 74 130 58 210S62 330 34 400', w: 9, c: '#95866f' },
  { d: 'M74 0C80 90 50 150 64 230S72 340 88 400', w: 11, c: '#6d5f4e' },
  { d: 'M48 0C62 80 58 160 66 240S56 340 60 400', w: 13, c: '#82735f' },
  { d: 'M66 0C60 100 72 170 60 250S76 350 72 400', w: 8, c: '#a89a86' },
  { d: 'M56 0C70 60 48 140 62 220S50 330 48 400', w: 8, c: '#594d40' },
]

export function Meaning() {
  const ref = useRef<HTMLElement>(null)
  useScrollProgress(ref)

  return (
    <section className="meaning wrap" ref={ref}>
      <div className="meaning__intro">
        <h2>Aala is the banyan. Vriksham is the tree.</h2>
        <p>
          A banyan lowers roots from its branches, and each one that reaches the ground becomes another trunk to hold
          the tree. Four things hold up life here.
        </p>
      </div>
      <Branch />
      <ul className="meaning__roots">
        {values.map((value, i) => (
          <li key={value.name} style={{ '--i': i } as CSSProperties}>
            <svg viewBox="0 0 120 400" preserveAspectRatio="none" aria-hidden="true">
              {strands.map((s) => (
                <path key={s.d} d={s.d} stroke={s.c} strokeWidth={s.w} pathLength="1" />
              ))}
            </svg>
            <h3>{value.name}</h3>
            <p>{value.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
