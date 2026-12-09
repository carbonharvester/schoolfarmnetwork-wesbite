// Illustrated school lunch plate, drawn in code. Amounts are per pupil per school day.
const items = [
  { id: 'cereal', title: 'Maize or rice', amount: '150 g, dry', note: 'Energy for the school day. Maize four days a week, rice on the fifth.' },
  { id: 'pulses', title: 'Beans and green grams', amount: '40 g, dry', note: 'Protein and iron, with cowpeas on some days.' },
  { id: 'greens', title: 'Leafy greens', amount: '60 g', note: 'Kale, managu and terere for vitamins A and C, iron and calcium.' },
  { id: 'veg', title: 'Onion and tomato', amount: '20 g', note: 'Flavour and more vitamins, cooked into the stew.' },
  { id: 'fruit', title: 'Fruit', amount: 'Once a week', note: 'A banana or a slice of pawpaw.' },
  { id: 'oil', title: 'Oil and salt', amount: '5 ml and 3 g', note: 'Fortified oil and iodised salt.' },
];

// Deterministic scatter inside one quarter of the plate (centre 540,360, food radius 186).
const rnd = (n: number) => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };
function scatter(q: [number, number], count: number, seed: number) {
  const out: [number, number, number][] = [];
  for (let i = 0; i < count * 4 && out.length < count; i++) {
    const r = 14 + Math.sqrt(rnd(seed + i)) * 168, a = (rnd(seed + i * 7.1) * 0.5 * Math.PI);
    const x = 540 + q[0] * (Math.cos(a) * r + 10), y = 360 + q[1] * (Math.sin(a) * r + 10);
    out.push([x, y, rnd(seed + i * 3.3) * 180]);
  }
  return out;
}
const Q = (sx: number, sy: number) => `M540 360 L${540 + sx * 190} 360 A190 190 0 0 ${sx * sy > 0 ? 1 : 0} 540 ${360 + sy * 190} Z`;
function Grains() {
  return <g clipPath="url(#q-tl)"><path d={Q(-1, -1)} fill="#f3ead2" />
    {scatter([-1, -1], 520, 1).map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx="5" ry="2.3" transform={`rotate(${r} ${x} ${y})`} fill={i % 5 ? '#fffaf0' : '#e6d7b2'} stroke="#e2d4ae" strokeWidth=".6" />)}</g>;
}
function Beans() {
  return <g clipPath="url(#q-tr)"><path d={Q(1, -1)} fill="#7a3a2a" />
    {scatter([1, -1], 150, 50).map(([x, y, r], i) => i % 6 === 5
      ? <circle key={i} cx={x} cy={y} r="6" fill="#7d9a3e" stroke="#58702a" strokeWidth="1" />
      : <ellipse key={i} cx={x} cy={y} rx="12" ry="7.5" transform={`rotate(${r} ${x} ${y})`} fill={i % 3 ? '#9b3326' : '#b5432f'} stroke="#5e1d17" strokeWidth="1" />)}</g>;
}
function Greens() {
  return <g clipPath="url(#q-bl)"><path d={Q(-1, 1)} fill="#2a5c34" />
    {scatter([-1, 1], 110, 90).map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-20 0c8-13 32-13 40 0-8 13-32 13-40 0z" fill={['#2f6b3c', '#3e8048', '#4f8f45'][i % 3]} /><path d="M-18 0h36" stroke="#9fc485" strokeWidth="1.2" /></g>)}</g>;
}
function OnionTomato() {
  return <g clipPath="url(#q-br)"><path d={Q(1, 1)} fill="#f6efe2" />
    {scatter([1, 1], 34, 140).map(([x, y], i) => i % 3 === 2
      ? <g key={i} fill="none" stroke="#b56aa0" strokeWidth="2.2"><ellipse cx={x} cy={y} rx="17" ry="14" /><ellipse cx={x} cy={y} rx="10" ry="8" /><ellipse cx={x} cy={y} rx="3.5" ry="3" /></g>
      : <g key={i}><circle cx={x} cy={y} r="20" fill="#d9423a" stroke="#a52c25" strokeWidth="2" /><circle cx={x} cy={y} r="13" fill="#ef7a63" /><circle cx={x - 4} cy={y - 3} r="2.2" fill="#f6e3a0" /><circle cx={x + 5} cy={y + 2} r="2.2" fill="#f6e3a0" /><circle cx={x} cy={y + 6} r="2.2" fill="#f6e3a0" /></g>)}</g>;
}

export function Plate() {
  return <figure className="plate" aria-labelledby="plate-caption">
    <svg className="plate-art" viewBox="0 0 1100 700" role="img" aria-label="An illustrated school lunch plate in four parts: maize or rice, beans and green grams, leafy greens, and onion and tomato, with fruit and a small dish of oil and salt beside it.">
      <defs>
        <radialGradient id="plate-rim" cx="50%" cy="45%" r="55%"><stop offset="80%" stopColor="#ffffff" /><stop offset="100%" stopColor="#e9e5da" /></radialGradient>
        <filter id="plate-shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#082a20" floodOpacity="0.16" /></filter>
        <clipPath id="q-tl"><path d={Q(-1, -1)} /></clipPath><clipPath id="q-tr"><path d={Q(1, -1)} /></clipPath><clipPath id="q-bl"><path d={Q(-1, 1)} /></clipPath><clipPath id="q-br"><path d={Q(1, 1)} /></clipPath>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10" fill="none" stroke="#123c2d" strokeWidth="1.6" /></marker>
      </defs>
      {/* cutlery */}
      <g fill="#c9cbc6" stroke="#aeb1ab" strokeWidth="1.5"><rect x="246" y="280" width="14" height="250" rx="7" /><path d="M234 190h38v82c0 14-38 14-38 0z" /><path d="M242 190v60M253 190v60M264 190v60" stroke="#9fa29c" /></g>
      <g fill="#c9cbc6" stroke="#aeb1ab" strokeWidth="1.5"><rect x="822" y="330" width="14" height="210" rx="7" /><ellipse cx="829" cy="280" rx="26" ry="46" /></g>
      {/* plate */}
      <circle cx="540" cy="360" r="232" fill="url(#plate-rim)" filter="url(#plate-shadow)" />
      <circle cx="540" cy="360" r="196" fill="#fbfaf6" stroke="#ece8dc" strokeWidth="2" />
      <g className="plate-food"><Grains /><Beans /><Greens /><OnionTomato /></g>
      <path d="M540 168v384M348 360h384" stroke="#fbfaf6" strokeWidth="6" />
      {/* fruit */}
      <g transform="translate(960 150)"><path d="M-60 40c20 36 86 44 118 8 6-7-2-14-9-9-30 22-78 16-98-12-4-6-14 4-11 13z" fill="#f2cf45" stroke="#c9a21f" strokeWidth="2" /><path d="M58 40l10-6" stroke="#6b5a1d" strokeWidth="5" strokeLinecap="round" /></g>
      <g transform="translate(1010 232)"><path d="M-44 10c0-34 88-34 88 0 0 30-88 30-88 0z" fill="#f08a3a" stroke="#c8692a" strokeWidth="2" /><path d="M-30 10c0-20 60-20 60 0 0 18-60 18-60 0z" fill="#f6a65d" /><g fill="#2b2b2b">{[-14,-4,6,16].map(x => <ellipse key={x} cx={x} cy={10} rx="3" ry="4" />)}</g></g>
      {/* oil and salt */}
      <g transform="translate(330 140)"><ellipse cx="0" cy="22" rx="40" ry="12" fill="#e7e2d4" /><path d="M-40 0v22c0 16 80 16 80 0V0" fill="#f2e7b8" stroke="#d6c98f" strokeWidth="2" /><ellipse cx="0" cy="0" rx="40" ry="12" fill="#efd56a" stroke="#d6c98f" strokeWidth="2" /></g>
      <g transform="translate(404 126)"><ellipse cx="0" cy="12" rx="20" ry="7" fill="#f4f2ec" stroke="#ddd8cc" /><ellipse cx="0" cy="8" rx="13" ry="4" fill="#ffffff" /></g>
      {/* annotations */}
      <g className="plate-notes" fill="#123c2d" fontFamily="Fraunces, Georgia, serif" fontSize="25">
        <text x="30" y="96">Oil and salt</text><text x="30" y="124" fontSize="19" fill="#3e6b57">5 ml fortified oil</text><text x="30" y="148" fontSize="19" fill="#3e6b57">3 g iodised salt</text>
        <path d="M200 112c40 0 66 10 84 26" fill="none" stroke="#123c2d" strokeWidth="1.6" markerEnd="url(#arrow)" />
        <text x="560" y="58">Maize or rice</text><text x="560" y="86" fontSize="19" fill="#3e6b57">150 g dry, every day</text>
        <path d="M555 70c-50 4-66 50-72 140" fill="none" stroke="#123c2d" strokeWidth="1.6" markerEnd="url(#arrow)" />
        <text x="900" y="62">Fruit</text><text x="900" y="90" fontSize="19" fill="#3e6b57">once a week</text>
        <path d="M955 100c6 20 8 30 6 46" fill="none" stroke="#123c2d" strokeWidth="1.6" markerEnd="url(#arrow)" />
        <text x="880" y="400">Beans and</text><text x="880" y="430">green grams</text><text x="880" y="458" fontSize="19" fill="#3e6b57">40 g dry, for protein</text><text x="880" y="482" fontSize="19" fill="#3e6b57">and iron</text>
        <path d="M874 405c-60-30-120-60-196-72" fill="none" stroke="#123c2d" strokeWidth="1.6" markerEnd="url(#arrow)" />
        <text x="30" y="560">Leafy greens</text><text x="30" y="588" fontSize="19" fill="#3e6b57">60 g kale, managu</text><text x="30" y="612" fontSize="19" fill="#3e6b57">and terere</text>
        <path d="M200 552c80-4 150-40 200-90" fill="none" stroke="#123c2d" strokeWidth="1.6" markerEnd="url(#arrow)" />
        <text x="700" y="640">Onion and tomato</text><text x="700" y="668" fontSize="19" fill="#3e6b57">20 g, cooked into the stew</text>
        <path d="M694 632c-20-30-40-60-50-120" fill="none" stroke="#123c2d" strokeWidth="1.6" markerEnd="url(#arrow)" />
      </g>
    </svg>
    <ul className="plate-list">{items.map(i => <li key={i.id}><strong>{i.title}</strong><span>{i.amount}</span><p>{i.note}</p></li>)}</ul>
    <figcaption id="plate-caption">Per pupil, per school day. Kenya's standard school ration of cereal, pulses, oil and salt covers about a third of a child's daily energy but has no vegetables or fruit. National guidelines call for three to four food groups, and this plate has four.</figcaption>
  </figure>;
}
