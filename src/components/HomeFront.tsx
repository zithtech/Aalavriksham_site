import type { CSSProperties, ReactNode } from 'react'
import type { HomeCareId } from '../content/site'
import { createKolam } from './kolam'

/** A clay-tiled eave across the full width. */
export const Eave = () => (
  <svg className="eave" width="100%" height="86" aria-hidden="true">
    <defs>
      <pattern id="eave-back" width="46" height="86" patternUnits="userSpaceOnUse" x="23">
        <path d="M0 0h46v34a23 23 0 0 1-46 0z" fill="#a5452c" />
        <path d="M0 0h7v46Q0 42 0 34z" fill="#8a3522" />
      </pattern>
      <pattern id="eave-front" width="46" height="86" patternUnits="userSpaceOnUse">
        <path d="M0 26h46v32a23 23 0 0 1-46 0z" fill="#c4603f" />
        <path d="M0 26h7v45Q0 66 0 58z" fill="#a5452c" />
        <path d="M33 30v34" stroke="#dc8260" strokeWidth="4" strokeLinecap="round" />
      </pattern>
    </defs>
    <rect width="100%" height="86" fill="url(#eave-back)" />
    <rect width="100%" height="86" fill="url(#eave-front)" />
    <rect width="100%" height="10" fill="#7c2f1e" />
  </svg>
)

const kolam = createKolam([1, 3, 5, 3, 1])

/** Draws itself as --p of the section grows. */
export const Kolam = () => (
  <svg
    className="kolam"
    viewBox={`${-kolam.width / 2 - 6} ${-kolam.height / 2 - 6} ${kolam.width + 12} ${kolam.height + 12}`}
    aria-hidden="true"
  >
    {kolam.loops.map((d) => (
      <path key={d} d={d} pathLength="1" />
    ))}
    {kolam.dots.map(([x, y]) => (
      <circle key={`${x},${y}`} cx={x} cy={y} r="3.4" />
    ))}
  </svg>
)

/** Night: a lamp left on beside the bed. */
const nursing = (
  <>
    <path d="M0 0h200v320H0z" fill="#22304f" />
    <path d="M0 256h200v64H0z" fill="#4b2f27" />
    <path d="M26 40h66v84H26z" fill="#0f1a33" stroke="#8a5a34" strokeWidth="6" />
    <path d="M73 62a17 17 0 1 0 5 25 14 14 0 0 1-5-25z" fill="#f7e3a6" />
    <path d="M59 40v84M26 82h66" stroke="#8a5a34" strokeWidth="3" />
    <circle cx="146" cy="72" r="23" fill="#f5f1e4" stroke="#d8a545" strokeWidth="5" />
    <path d="M146 72V56M146 72l10 6" stroke="#22304f" strokeWidth="3.4" strokeLinecap="round" />
    <radialGradient id="lamp-glow">
      <stop offset="0" stopColor="#ffc861" stopOpacity=".85" />
      <stop offset="1" stopColor="#ffc861" stopOpacity="0" />
    </radialGradient>
    <circle className="scene__glow" cx="156" cy="170" r="84" fill="url(#lamp-glow)" opacity=".7" />
    <path d="M138 180l8-34h20l8 34z" fill="#ffd98a" />
    <path d="M156 180v24M146 206h20" stroke="#d8a545" strokeWidth="5" strokeLinecap="round" />
    <path d="M126 208h60v9h-60zM131 217h7v62h-7zM174 217h7v62h-7z" fill="#8a5a34" />
    <path d="M131 232h50v20h-50z" fill="#714626" />
    <path d="M0 178h12v102H0zM108 232h9v48h-9z" fill="#714626" />
    <path d="M0 226h114v30H0z" fill="#f5f1e4" />
    <path d="M6 208q22-12 42 2v20H6z" fill="#fff" />
    <path d="M40 216q36-10 74 8v34H40z" fill="#c9302c" />
    <path d="M40 216q7-2 13-2v44H40z" fill="#f1c04f" />
    <path d="M62 214v44M88 217v41" stroke="#a92320" strokeWidth="4" />
  </>
)

/** Day: the ambulance, already outside. */
const ambulance = (
  <>
    <path d="M0 0h200v320H0z" fill="#bfe0e4" />
    <circle cx="158" cy="52" r="19" fill="#fff2c2" />
    <path d="M12 74a14 14 0 0 1 24-8 18 18 0 0 1 32 8z" fill="#fff" />
    <path d="M0 150h34v-28h40v28h52v-40h44v40h30v110H0z" fill="#93c3c9" />
    <path d="M0 252h200v68H0z" fill="#6f7a80" />
    <path d="M92 294h16l5 26H87z" fill="#f5f1e4" />
    <ellipse cx="100" cy="280" rx="80" ry="9" fill="#4f595e" />
    <path d="M36 252h26v26a6 6 0 0 1-6 6H42a6 6 0 0 1-6-6zM138 252h26v26a6 6 0 0 1-6 6h-14a6 6 0 0 1-6-6z" fill="#1c2529" />
    <path d="M38 124q2-12 14-12h96q12 0 14 12l8 72v64H30v-64z" fill="#fff" />
    <path className="scene__beacon" d="M72 112v-8a8 8 0 0 1 8-8h40a8 8 0 0 1 8 8v8z" fill="#df4a40" />
    <rect x="58" y="118" width="84" height="19" rx="3" fill="#c9302c" />
    <text x="100" y="132.5" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily="Anek Latin Variable, sans-serif">AMBULANCE</text>
    <path d="M47 144h106l8 48H39z" fill="#1c4b4f" />
    <path d="M60 144h26l-22 48H42z" fill="#39777b" />
    <path d="M30 206h140v14H30z" fill="#c9302c" />
    <rect x="68" y="226" width="64" height="22" rx="5" fill="#39474d" />
    <path d="M74 233h52M74 240h52" stroke="#7b898f" strokeWidth="2.5" />
    <circle cx="48" cy="236" r="10" fill="#ffe9a8" stroke="#d3dcde" strokeWidth="3" />
    <circle cx="152" cy="236" r="10" fill="#ffe9a8" stroke="#d3dcde" strokeWidth="3" />
    <path d="M26 252h148v10H26z" fill="#d3dcde" />
    <path d="M36 168H24v22h10zM164 168h12v22h-10z" fill="#39474d" />
  </>
)

/** The telephone, and a doctor's bag next to it. */
const doctor = (
  <>
    <path d="M0 0h200v320H0z" fill="#f3e3cf" />
    <path d="M0 256h200v64H0z" fill="#b5654a" />
    <path d="M0 250h200v8H0z" fill="#fff8ec" />
    <path d="M54 38h92v74H54z" fill="#fff" stroke="#8a5a34" strokeWidth="6" />
    <path d="M62 76h20l8-18 12 36 10-26 6 8h20" fill="none" stroke="#c9302c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 206h172v11H14zM26 217h9v76h-9zM165 217h9v76h-9z" fill="#714626" />
    <path d="M35 217h130v17H35z" fill="#8a5a34" />
    <path d="M124 160v-9a9 9 0 0 1 9-9h18a9 9 0 0 1 9 9v9" fill="none" stroke="#3c2417" strokeWidth="6" />
    <path d="M104 168a10 10 0 0 1 10-10h56a10 10 0 0 1 10 10v38h-76z" fill="#5e3a22" />
    <path d="M104 178h76v6h-76z" fill="#3c2417" />
    <rect x="135" y="173" width="14" height="15" rx="3" fill="#d8a545" />
    <path d="M114 160c-12 26 2 60-8 78-8 14-24 8-22-6" fill="none" stroke="#1c4b4f" strokeWidth="4.5" strokeLinecap="round" />
    <circle cx="84" cy="230" r="8" fill="#d3dcde" stroke="#1c4b4f" strokeWidth="3" />
    <path d="M30 206q2-30 16-32h18q14 2 16 32z" fill="#c9302c" />
    <circle cx="55" cy="190" r="11" fill="#f5f1e4" />
    <circle cx="55" cy="190" r="4" fill="#a92320" />
    <g className="scene__handset">
      <path d="M22 172q-4-18 14-20h38q18 2 14 20H74q0-8-6-8H42q-6 0-6 8z" fill="#a92320" />
    </g>
    <path className="scene__ring" d="M16 146q-8-8-6-20M26 138q-5-5-4-13M94 146q8-8 6-20M84 138q5-5 4-13" fill="none" stroke="#c9302c" strokeWidth="3.5" strokeLinecap="round" />
  </>
)

const scenes: Record<HomeCareId, ReactNode> = { nursing, ambulance, doctor }

const Panels = () => (
  <svg viewBox="0 0 100 320" preserveAspectRatio="none">
    <path d="M0 0h100v320H0z" fill="var(--paint)" />
    {[[18, 74], [108, 74], [198, 104]].map(([y, height]) => (
      <g key={y}>
        <rect x="16" y={y} width="68" height={height} fill="var(--shade)" />
        <rect x="23" y={y + 8} width="61" height={height - 8} fill="var(--light)" />
        <rect x="23" y={y + 8} width="54" height={height - 15} fill="var(--paint)" />
      </g>
    ))}
    {[10, 100, 190, 310].map((y) => [10, 36, 64, 90].map((x) => <circle key={`${x},${y}`} cx={x} cy={y} r="2.8" fill="#e2b552" />))}
  </svg>
)

/** Marigolds strung across the top of a doorway, in two dips. */
const flowers = Array.from({ length: 25 }, (_, i) => {
  const t = (i % 12.5) / 12.5
  const x = 4 + i * 8
  return { x, y: 7 + Math.sin(Math.PI * t) * 24, fill: ['#f08a24', '#f6a935', '#e56f1c'][i % 3] }
})

/** A double door that opens as --p of the section grows. `index` sets its turn. */
export const Doorway = ({ id, index }: { id: HomeCareId; index: number }) => (
  <div className={`door door--${id}`} style={{ '--i': index } as CSSProperties} aria-hidden="true">
    <svg className="door__scene" viewBox="0 0 200 320">
      {scenes[id]}
    </svg>
    <div className="door__leaf door__leaf--left">
      <Panels />
    </div>
    <div className="door__leaf door__leaf--right">
      <Panels />
    </div>
    <svg className="door__garland" viewBox="0 0 200 46">
      {flowers.map(({ x, y, fill }) => (
        <g key={x}>
          <circle cx={x} cy={y} r="6.4" fill={fill} />
          <circle cx={x} cy={y} r="2.6" fill="#ffd166" />
        </g>
      ))}
    </svg>
  </div>
)
