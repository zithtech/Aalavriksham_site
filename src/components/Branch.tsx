const greens = ['#1d5c3a', '#2f7746', '#4d9455', '#79b266']

/* Leaves are placed along the limb with a fixed pattern, so renders are stable. */
const leaves = Array.from({ length: 150 }, (_, i) => {
  const x = (i * 1400) / 150 + ((i * 37) % 23)
  const up = i % 3 !== 0
  return {
    x,
    y: 62 + Math.sin(x / 190) * 9 + (up ? -8 : 10) - ((i * 13) % 17) * (up ? 1 : -0.4),
    turn: (up ? -90 : 90) + (((i * 53) % 100) - 50) * 1.3,
    size: 0.8 + ((i * 29) % 10) / 14,
    fill: greens[(i * 7) % 4],
  }
})

/** A leafy banyan limb across the full width of the page. */
export function Branch() {
  return (
    <svg className="branch" viewBox="0 0 1400 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M-20 50C200 84 380 40 620 62s420 18 800-14v34c-360 26-560 22-800 8S220 98-20 78z" fill="#82735f" />
      <path d="M-20 68C200 96 380 60 620 80s420 16 800-12v14c-360 26-560 22-800 8S220 98-20 78z" fill="#594d40" />
      <path d="M-20 56C200 88 380 46 620 67s420 18 800-13" stroke="#a89a86" strokeWidth="4" fill="none" />
      {leaves.map((l, i) => (
        <path
          key={i}
          d="M0 0C6-12 22-11 30 0 22 11 6 12 0 0z"
          fill={l.fill}
          transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)}) rotate(${l.turn.toFixed(0)}) scale(${l.size.toFixed(2)})`}
        />
      ))}
    </svg>
  )
}
