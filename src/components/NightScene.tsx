/** A home at night with the light on and an ambulance at the gate. */
export function NightScene() {
  return (
    <svg className="night" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle cx="1010" cy="78" r="38" fill="#f7e3a6" />
      {[[90, 60], [220, 120], [330, 40], [470, 96], [640, 38], [760, 110], [880, 44], [1120, 130]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="2.4" fill="#cfe3c8" />
      ))}
      <path d="M0 300c90-60 170-30 240-64s150-20 220 14 160-10 250-20 170 24 250-4 160-30 240 10v184H0z" fill="#174a35" />
      <g stroke="#0a2c1f" strokeWidth="11" fill="none" strokeLinecap="round">
        <path d="M152 380c4-90-4-160 14-232" />
        
      </g>
      <g fill="#0a2c1f">
        {[-172, -140, -100, -62, -30, 4, 38, 148, 186].map((turn) => (
          <path key={turn} d="M0-5C34-30 74-26 104 14 70 2 36 2 0 7z" transform={`translate(166 148) rotate(${turn}) scale(1 ${Math.abs(turn) > 90 ? -1 : 1})`} />
        ))}
      </g>
      <g>
        <path d="M330 206L560 112l230 94z" fill="#b5502f" />
        <path d="M560 112l230 94H560z" fill="#97401f" />
        <rect x="360" y="206" width="400" height="176" fill="#f5f1e4" />
        <rect x="600" y="206" width="160" height="176" fill="#ddd9c8" />
        <rect x="360" y="206" width="400" height="10" fill="#c9c4b0" />
        <rect x="398" y="242" width="122" height="82" fill="#8a4f25" />
        <rect x="405" y="249" width="108" height="68" fill="#ffd166" />
        <path d="M405 249h34c0 28-10 52-34 60zM513 249h-34c0 28 10 52 34 60z" fill="#f4b13e" />
        <path d="M459 249v68" stroke="#8a4f25" strokeWidth="5" />
        <rect x="560" y="238" width="78" height="144" fill="#6b3a19" />
        <rect x="567" y="245" width="64" height="137" fill="#9c5b2b" />
        <circle cx="620" cy="314" r="4" fill="#f1c04f" />
        <rect x="672" y="246" width="60" height="62" fill="#8a4f25" />
        <rect x="678" y="252" width="48" height="50" fill="#ffd166" />
        <path d="M702 252v50M678 277h48" stroke="#8a4f25" strokeWidth="4" />
        <path d="M594 222a6 6 0 0 1 12 0v8h-12z" fill="#ffd166" />
        <path d="M546 382h106l10 14H536z" fill="#c9c4b0" />
      </g>
      <rect y="384" width="1200" height="36" fill="#0a2c1f" />
      <g className="night__van">
        <path d="M1096 340l104-26v70l-104-12z" fill="#f7e3a6" opacity=".22" />
        <path d="M842 258h170c12 0 20 4 27 14l30 46 24 10c8 4 11 9 11 18v34H842z" fill="#fff" />
        <path d="M842 344h262v36H842z" fill="#dfe8dd" />
        <path d="M842 328h252l8 10v10H842z" fill="#c9302c" />
        <path d="M986 272h24c8 0 12 2 17 10l22 34h-63z" fill="#1c4b4f" />
        <path d="M986 272h24l-18 44h-6z" fill="#32696c" />
        <rect x="864" y="274" width="104" height="36" rx="3" fill="#dfe8dd" />
        <text x="916" y="298" textAnchor="middle" fontSize="16" fontWeight="700" fill="#c9302c" fontFamily="Anek Latin Variable, sans-serif">AMBULANCE</text>
        <rect x="920" y="246" width="54" height="12" rx="5" fill="#df4a40" />
        {[900, 1044].map((x) => (
          <g key={x}>
            <circle cx={x} cy="378" r="25" fill="#12211b" />
            <circle cx={x} cy="378" r="11" fill="#b9c4c8" />
          </g>
        ))}
        <rect x="1092" y="336" width="12" height="13" rx="3" fill="#f7e3a6" />
      </g>
    </svg>
  )
}
