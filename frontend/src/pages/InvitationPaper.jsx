const range = n => Array.from({ length: n }, (_, i) => i)

const Svg = ({ className, box, fit, children }) => (
  <svg className={`orn ${className}`} viewBox={box} preserveAspectRatio={fit} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
    {children}
  </svg>
)

const Leaf = ({ x, y, a, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M0 0C8-9 22-9 32 0C22 9 8 9 0 0Z" fill="currentColor" fillOpacity=".5" />
    <path d="M2 0H26" strokeWidth=".6" />
  </g>
)

const Bloom = ({ x, y, s = 1 }) => (
  <g className="bloom" transform={`translate(${x} ${y}) scale(${s})`} strokeWidth=".6">
    {[[1, 0, 8, '.38'], [0.72, 36, 7, '.55'], [0.45, 0, 5, '.75']].map(([size, turn, n, opacity]) => (
      <g key={size} transform={`rotate(${turn}) scale(${size})`}>
        {range(n).map(i => <path key={i} transform={`rotate(${(i * 360) / n})`} d="M0 0C-18-8-21-30-7-32Q0-27 7-32C21-30 18-8 0 0Z" fill="currentColor" fillOpacity={opacity} />)}
      </g>
    ))}
    {range(7).map(i => <circle key={i} cx={Math.cos(i) * 4} cy={Math.sin(i) * 4} r="1.6" fill="#e8c56a" stroke="none" />)}
  </g>
)

// Ukiran sudut bersulur
const Corner = ({ pos }) => (
  <Svg className={`corner ${pos}`} box="0 0 100 100">
    <path d="M4 96V22Q4 4 22 4H96" />
    <path d="M10 70V26Q10 10 26 10H70" strokeWidth=".6" />
    <path d="M12 12C44 14 58 30 52 44C46 57 27 50 32 39C35 32 46 35 43 42" strokeWidth="1.3" />
    <path d="M12 12C14 44 30 58 44 52" strokeWidth="1.3" />
    <Leaf x={52} y={17} a={8} s={0.8} />
    <Leaf x={17} y={52} a={82} s={0.8} />
    <circle cx="12" cy="12" r="3.5" fill="currentColor" />
  </Svg>
)

export const Spray = ({ pos }) => (
  <Svg className={`spray ${pos}`} box="0 0 180 180">
    <path d="M0 150C25 90 40 45 165 8M20 108C55 100 78 112 92 140M62 52C90 55 108 68 116 92" />
    {[[30, 92, -110], [34, 90, 15], [66, 55, -105], [96, 33, -60], [100, 32, 28], [132, 18, -45], [60, 104, 42], [88, 62, 50]].map(([x, y, a]) => (
      <Leaf key={`${x}-${y}`} x={x} y={y} a={a} />
    ))}
    <Bloom x={44} y={52} s={1.25} />
    <Bloom x={16} y={118} s={0.8} />
    <Bloom x={108} y={22} s={0.65} />
    <Bloom x={94} y={140} s={0.5} />
  </Svg>
)

// Ronce melati, hiasan pengantin Jawa
const Melati = ({ pos, count }) => (
  <Svg className={`melati ${pos}`} box={`0 0 24 ${count * 13 + 36}`}>
    <path d={`M12 0V${count * 13}`} strokeWidth=".5" />
    {range(count).map(i => (
      <g key={i} transform={`translate(12 ${i * 13 + 8})`} fill="#fffdf4" strokeWidth=".6">
        <ellipse rx="3.4" ry="6" transform="rotate(34)" />
        <ellipse rx="3.4" ry="6" transform="rotate(-34)" />
      </g>
    ))}
    <g transform={`translate(12 ${count * 13 + 6})`} fill="#fffdf4" strokeWidth=".7">
      {[-28, 0, 28].map(a => <path key={a} transform={`rotate(${a})`} d="M0 0C-6 8-5 20 0 27C5 20 6 8 0 0Z" />)}
    </g>
  </Svg>
)

const Arch = () => (
  <Svg className="arch" box="0 0 300 480" fit="xMidYMin meet">
    <path d="M8 480V170C8 92 76 66 150 8C224 66 292 92 292 170V480" />
    <path d="M18 480V172C18 101 82 76 150 22C218 76 282 101 282 172V480" strokeWidth=".5" />
    <circle cx="150" cy="8" r="4" fill="currentColor" />
  </Svg>
)

const Sunburst = ({ pos }) => (
  <Svg className={`sunburst ${pos}`} box="0 0 240 124">
    {range(25).map(i => (
      <path key={i} transform={`rotate(${i * 7.5 - 90} 120 120)`} d={`M120 80V${i % 2 ? 34 : 6}`} strokeWidth={i % 2 ? 0.6 : 1.2} />
    ))}
    <path d="M80 120a40 40 0 0 1 80 0M90 120a30 30 0 0 1 60 0M0 122H240" />
  </Svg>
)

const lines = {
  1: 'M0 8H60M100 8H160M80 1L87 8L80 15L73 8ZM66 8q4-6 7 0q-3 6-7 0M94 8q-4-6-7 0q3 6 7 0',
  2: 'M0 8C30-2 48 18 68 8M92 8C112-2 130 18 160 8M80 14C68 7 72-1 80 5C88-1 92 7 80 14Z',
  3: 'M0 8q20-9 40 0t40 0t40 0t40 0M40 8q4-8 12-7q-2 8-12 7M120 8q-4 8-12 7q2-8 12-7',
  4: 'M66 8H94',
  5: 'M0 3H62M12 8H62M24 13H62M98 3H160M98 8H148M98 13H136M80 0L92 8L80 16L68 8Z',
  6: 'M8 8H152',
}

const Divider = ({ id }) => (
  <Svg className={`divider line-${id}`} box="0 0 160 16"><path d={lines[id]} /></Svg>
)

export const ornaments = {
  1: <>{['tl', 'tr', 'bl', 'br'].map(p => <Corner key={p} pos={p} />)}</>,
  2: <><Arch /><Spray pos="bl" /><Spray pos="br" /></>,
  3: <>{['tl', 'tr', 'bl', 'br'].map(p => <Spray key={p} pos={p} />)}</>,
  4: null,
  5: <><Sunburst pos="top" /><Sunburst pos="bottom" /></>,
  6: <>{[[1, 15], [2, 10], [3, 6]].flatMap(([i, n]) => ['l', 'r'].map(side => <Melati key={side + i} pos={`${side} m${i}`} count={n} />))}</>,
}

export default function InvitationPaper({ form, templateId }) {
  const groom = form.groom || 'Nama Pria'
  const bride = form.bride || 'Nama Wanita'
  const parsed = new Date(`${form.date}T00:00:00`)
  const valid = !Number.isNaN(parsed.getTime())
  const part = options => (valid ? parsed.toLocaleDateString('id-ID', options) : '–')

  const chars = Math.max(6, ...`${groom} ${bride}`.split(/\s+/).map(word => word.length))

  return (
    <div style={{ '--chars': chars }} className={`preview-paper template-design-${templateId}`}>
      <div className="invitation-artwork">
        {ornaments[templateId]}
        <div className="monogram">{groom.trim()[0]}<i>&amp;</i>{bride.trim()[0]}</div>
        <p className="preview-kicker">Pernikahan</p>
        <h2 className="preview-names">
          <span>{groom}</span><em>&amp;</em><span>{bride}</span>
        </h2>
        <Divider id={templateId} />
        <p className="preview-description">{form.description}</p>
        <div className="preview-date">
          <span>{part({ weekday: 'long' })}</span>
          <strong>{part({ day: 'numeric' })}</strong>
          <span>{part({ month: 'long' })}<br />{part({ year: 'numeric' })}</span>
        </div>
        <p className="preview-time">Pukul {form.time ? form.time.replace(':', '.') : '–'}</p>
        <div className="preview-venue">
          <h3>{form.venue || 'Lokasi Acara'}</h3>
          <p>{form.address || 'Alamat acara'}</p>
        </div>
      </div>
    </div>
  )
}
