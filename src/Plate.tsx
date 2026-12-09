// Illustrated school lunch plate, drawn in code. Amounts are per pupil per school day.
import '@fontsource/caveat/latin-600.css';

const items = [
  { id: 'cereal', title: 'Maize or rice', amount: '150 g, dry', note: 'Energy for the school day. Maize four days a week, rice on the fifth.' },
  { id: 'pulses', title: 'Beans and green grams', amount: '40 g, dry', note: 'Protein and iron, with cowpeas on some days.' },
  { id: 'greens', title: 'Leafy greens', amount: '60 g', note: 'Kale, managu and terere for vitamins A and C, iron and calcium.' },
  { id: 'veg', title: 'Onion and tomato', amount: '20 g', note: 'Flavour and more vitamins, cooked into the stew.' },
  { id: 'fruit', title: 'Fruit', amount: 'Once a week', note: 'A banana or a slice of pawpaw.' },
  { id: 'oil', title: 'Oil and salt', amount: '5 ml and 3 g', note: 'Fortified oil and iodised salt.' },
];

// Deterministic pseudo-random numbers so the server and browser draw the same plate.
const rnd = (n: number) => { const x = Math.sin(n * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); };
// Points inside an ellipse, denser toward the middle, sorted back to front.
function pile(cx: number, cy: number, rx: number, ry: number, count: number, seed: number) {
  const out: { x: number; y: number; r: number; k: number }[] = [];
  for (let i = 0; i < count; i++) {
    const a = rnd(seed + i * 1.7) * Math.PI * 2, d = Math.pow(rnd(seed + i * 3.1), 0.62);
    out.push({ x: cx + Math.cos(a) * d * rx, y: cy + Math.sin(a) * d * ry, r: rnd(seed + i * 5.3) * 360, k: i });
  }
  return out.sort((p, q) => p.y - q.y);
}
const f = (n: number) => n.toFixed(1);

function Rice() {
  return <g filter="url(#food-shadow)">
    <path d="M418 318c-6-52 38-96 92-94 48 2 84 40 80 90-4 46-44 70-90 68-44-2-78-24-82-64z" fill="#efe5c8" />
    {pile(504, 304, 80, 68, 430, 11).map(p => <ellipse key={p.k} cx={f(p.x)} cy={f(p.y)} rx="6.4" ry="2.5" transform={`rotate(${f(p.r)} ${f(p.x)} ${f(p.y)})`} fill={p.k % 7 === 0 ? '#e9dcb4' : p.k % 3 ? '#fffdf6' : '#f8f1dc'} stroke="#d8c99c" strokeWidth=".5" />)}
  </g>;
}
function Beans() {
  const bean = 'M-14 1c-1-9 7-13 14-10 6 2 13 1 14 8 1 8-8 11-15 10-7-1-12-1-13-8z';
  return <g filter="url(#food-shadow)">
    <path d="M612 318c-8-50 36-92 86-90 48 2 86 38 82 88-4 44-42 68-88 66-42-2-74-26-80-64z" fill="#5b1f17" />
    {pile(697, 306, 76, 64, 74, 37).map(p => p.k % 5 === 4
      ? <g key={p.k}><circle cx={f(p.x)} cy={f(p.y)} r="6.5" fill="url(#gram)" stroke="#4d6424" strokeWidth=".8" /><circle cx={f(p.x - 2)} cy={f(p.y - 2)} r="1.6" fill="#e3f0b6" opacity=".8" /></g>
      : <g key={p.k} transform={`translate(${f(p.x)} ${f(p.y)}) rotate(${f(p.r)})`}><path d={bean} fill={p.k % 2 ? 'url(#bean-a)' : 'url(#bean-b)'} stroke="#4a1510" strokeWidth=".9" /><path d="M-8-4c4-3 9-3 13-1" fill="none" stroke="#f0a59a" strokeWidth="1.6" strokeLinecap="round" opacity=".55" /><ellipse cx="0" cy="5" rx="3" ry="1.2" fill="#f4e6d8" opacity=".75" /></g>)}
  </g>;
}
function Greens() {
  const leaf = 'M0-40c12 3 20 12 17 22 9 5 9 17 1 22 5 10-4 22-18 26-14-4-23-16-18-26-8-5-8-17 1-22-3-10 5-19 17-22z';
  return <g filter="url(#food-shadow)">
    {pile(505, 478, 62, 52, 15, 71).map(p => <g key={p.k} transform={`translate(${f(p.x)} ${f(p.y)}) rotate(${f(p.r)}) scale(${f(0.85 + rnd(p.k) * 0.5)})`}>
      <path d={leaf} fill={['url(#leaf-a)', 'url(#leaf-b)', 'url(#leaf-c)'][p.k % 3]} stroke="#1d4a28" strokeWidth="1" />
      <path d="M0-36V28M0-20l-10-8M0-20l10-8M0-4l-13-8M0-4l13-8M0 12l-11-7M0 12l11-7" fill="none" stroke="#b9dba0" strokeWidth="1.3" strokeLinecap="round" opacity=".8" />
    </g>)}
  </g>;
}
function TomatoOnion() {
  const tomato = (x: number, y: number, s: number, r: number, k: string) => <g key={k} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <circle r="34" fill="url(#tom)" stroke="#9e2a22" strokeWidth="1.5" /><circle r="26" fill="#f3806a" />
    {[0, 72, 144, 216, 288].map(a => <g key={a} transform={`rotate(${a})`}><path d="M0-22c8 1 11 9 7 15-3 4-11 4-14 0-4-6-1-14 7-15z" fill="#e2503f" /><ellipse cx="-2.5" cy="-13" rx="1.6" ry="2.6" fill="#f7e3a1" /><ellipse cx="3" cy="-10" rx="1.6" ry="2.6" fill="#f7e3a1" /></g>)}
    <circle r="5" fill="#f6a48e" /><path d="M-22-16c6-8 16-12 26-11" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".45" />
  </g>;
  const onion = (x: number, y: number, s: number, k: string) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`} fill="none">
    <ellipse rx="27" ry="24" fill="#fbf4f8" stroke="#8d3f7d" strokeWidth="3.4" /><ellipse rx="19" ry="17" stroke="#c58ab8" strokeWidth="2.6" /><ellipse rx="11.5" ry="10" stroke="#a65a96" strokeWidth="2.4" /><ellipse rx="4.5" ry="4" stroke="#c58ab8" strokeWidth="2" />
  </g>;
  return <g filter="url(#food-shadow)">
    {onion(650, 450, 1, 'o1')}{tomato(712, 446, 1, 10, 't1')}{onion(748, 494, .9, 'o2')}{tomato(668, 506, .95, 80, 't2')}{onion(706, 540, .8, 'o3')}{tomato(742, 428, .62, 40, 't3')}
  </g>;
}

export function Plate() {
  const ink = '#1d2b24';
  return <figure className="plate" aria-labelledby="plate-caption">
    <svg className="plate-art" viewBox="0 0 1200 780" role="img" aria-label="An illustrated school lunch plate in four parts: maize or rice, beans and green grams, leafy greens, and onion and tomato, with fruit and a small bowl of oil beside it.">
      <defs>
        <radialGradient id="plate-rim" cx="50%" cy="42%" r="58%"><stop offset="72%" stopColor="#ffffff" /><stop offset="90%" stopColor="#f1eee6" /><stop offset="100%" stopColor="#dcd7ca" /></radialGradient>
        <radialGradient id="plate-well" cx="50%" cy="45%" r="55%"><stop offset="0%" stopColor="#ffffff" /><stop offset="88%" stopColor="#f7f5ee" /><stop offset="100%" stopColor="#e6e2d6" /></radialGradient>
        <linearGradient id="metal" x1="0" x2="1"><stop offset="0" stopColor="#a9ada8" /><stop offset=".35" stopColor="#eceeea" /><stop offset=".7" stopColor="#bfc3bd" /><stop offset="1" stopColor="#8f948e" /></linearGradient>
        <radialGradient id="bean-a" cx="35%" cy="30%"><stop offset="0" stopColor="#c8523f" /><stop offset=".6" stopColor="#8f2a20" /><stop offset="1" stopColor="#5e1a14" /></radialGradient>
        <radialGradient id="bean-b" cx="35%" cy="30%"><stop offset="0" stopColor="#b8473a" /><stop offset=".6" stopColor="#7a231b" /><stop offset="1" stopColor="#4f1611" /></radialGradient>
        <radialGradient id="gram" cx="35%" cy="30%"><stop offset="0" stopColor="#b5cc6a" /><stop offset="1" stopColor="#5f7d2c" /></radialGradient>
        <linearGradient id="leaf-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4f9a52" /><stop offset="1" stopColor="#1f5a2e" /></linearGradient>
        <linearGradient id="leaf-b" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f8747" /><stop offset="1" stopColor="#174a26" /></linearGradient>
        <linearGradient id="leaf-c" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#2c6f3a" /><stop offset="1" stopColor="#5fa457" /></linearGradient>
        <radialGradient id="tom" cx="40%" cy="35%"><stop offset="0" stopColor="#ef5a48" /><stop offset="1" stopColor="#c7352b" /></radialGradient>
        <radialGradient id="oil" cx="40%" cy="35%"><stop offset="0" stopColor="#fbe58a" /><stop offset=".7" stopColor="#e9bf34" /><stop offset="1" stopColor="#c99a1c" /></radialGradient>
        <linearGradient id="banana" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f9e06a" /><stop offset="1" stopColor="#e3b52a" /></linearGradient>
        <radialGradient id="pawpaw" cx="50%" cy="45%"><stop offset="0" stopColor="#f9b15c" /><stop offset="1" stopColor="#ee7f2d" /></radialGradient>
        <filter id="plate-shadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#082a20" floodOpacity="0.2" /></filter>
        <filter id="food-shadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#2a1a0a" floodOpacity="0.28" /></filter>
        <filter id="soft-shadow" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="9" stdDeviation="8" floodColor="#082a20" floodOpacity="0.2" /></filter>
        <marker id="arrow" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M1 1.5 10 6 1.5 10.5" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></marker>
      </defs>

      {/* fork */}
      <g filter="url(#soft-shadow)" fill="url(#metal)" stroke="#8d918b" strokeWidth="1">
        <path d="M286 236v78c0 14 10 22 16 26l-5 196c0 12 22 12 22 0l-5-196c6-4 16-12 16-26v-78c0-5-7-5-7 0v70h-7v-70c0-5-7-5-7 0v70h-7v-70c0-5-7-5-7 0v70h-2v-70c0-5-7-5-7 0z" />
      </g>
      {/* spoon */}
      <g filter="url(#soft-shadow)" fill="url(#metal)" stroke="#8d918b" strokeWidth="1">
        <path d="M912 246c-22 0-34 26-34 54 0 26 12 44 26 50l-5 190c0 12 26 12 26 0l-5-190c14-6 26-24 26-50 0-28-12-54-34-54z" /><ellipse cx="912" cy="298" rx="22" ry="38" fill="#f3f4f1" opacity=".5" stroke="none" />
      </g>

      {/* plate */}
      <circle cx="600" cy="392" r="252" fill="url(#plate-rim)" filter="url(#plate-shadow)" />
      <circle cx="600" cy="392" r="206" fill="url(#plate-well)" stroke="#e3dfd3" strokeWidth="1.5" />
      <path d="M600 196v392M404 392h392" stroke="#8b8676" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
      <g transform="translate(0 0)"><Rice /><Beans /><Greens /><TomatoOnion /></g>

      {/* oil in a glass bowl, with a pinch of salt */}
      <g filter="url(#soft-shadow)"><circle cx="352" cy="156" r="50" fill="#ffffff" opacity=".9" stroke="#d9dedb" strokeWidth="3" /><circle cx="352" cy="156" r="39" fill="url(#oil)" /><path d="M326 140c8-12 22-18 36-16" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7" /></g>
      <g filter="url(#soft-shadow)" transform="translate(4 -96)"><path d="M420 214c4-12 30-14 38-2 4 8-34 12-38 2z" fill="#ffffff" stroke="#dcd8cc" strokeWidth="1" />{pile(439, 210, 14, 4, 26, 5).map(p => <circle key={p.k} cx={f(p.x)} cy={f(p.y)} r="1.1" fill="#d9d5c8" />)}</g>

      {/* fruit */}
      <g filter="url(#soft-shadow)">
        <path d="M940 178c30 44 108 52 150 6 7-8-4-18-12-11-36 30-92 26-122-8-6-7-22 4-16 13z" fill="url(#banana)" stroke="#b58e1c" strokeWidth="1.6" /><path d="M958 178c30 26 76 30 112 6" fill="none" stroke="#c9a02a" strokeWidth="1.4" opacity=".6" /><path d="M1088 176l12-9" stroke="#5c4a17" strokeWidth="7" strokeLinecap="round" /><path d="M942 172l-6-7" stroke="#5c4a17" strokeWidth="5" strokeLinecap="round" />
        <g transform="translate(1046 282) rotate(-18)"><path d="M-70 0c0-40 30-52 70-52s70 12 70 52-30 46-70 46-70-6-70-46z" fill="#e9a23a" stroke="#c27a1f" strokeWidth="2" /><path d="M-60 0c0-32 26-42 60-42s60 10 60 42-26 37-60 37-60-5-60-37z" fill="url(#pawpaw)" /><path d="M-34 0c0-14 14-18 34-18s34 4 34 18-14 15-34 15-34-1-34-15z" fill="#b8521d" />{pile(0, 0, 27, 9, 18, 9).map(p => <ellipse key={p.k} cx={f(p.x)} cy={f(p.y)} rx="3.4" ry="4.4" fill="#231a14" />)}{pile(0, 0, 27, 9, 18, 9).map(p => <circle key={'h' + p.k} cx={f(p.x - 1)} cy={f(p.y - 1.5)} r=".9" fill="#fff" opacity=".6" />)}</g>
      </g>

      {/* hand-lettered notes */}
      <g className="plate-notes" fill={ink} fontFamily="Caveat, 'Bradley Hand', 'Segoe Script', cursive" fontWeight="600" fontSize="38">
        <text x="40" y="90">a little oil and salt</text><text x="40" y="126" fontSize="29" fill="#3e6b57">5 ml fortified oil</text><text x="40" y="158" fontSize="29" fill="#3e6b57">3 g iodised salt</text>
        <path d="M226 134c26 2 46 8 66 16" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" markerEnd="url(#arrow)" />

        <text x="520" y="62">maize or rice</text><text x="520" y="98" fontSize="29" fill="#3e6b57">150 g dry = energy for the day</text>
        <path d="M512 74c-34 10-40 62-30 132" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" markerEnd="url(#arrow)" />

        <text x="928" y="88">fruit</text><text x="928" y="122" fontSize="29" fill="#3e6b57">once a week</text>
        <path d="M1000 134c10 10 14 18 16 30" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" markerEnd="url(#arrow)" />

        <text x="962" y="424">beans and</text><text x="962" y="462">green grams</text><text x="962" y="498" fontSize="29" fill="#3e6b57">40 g dry =</text><text x="962" y="530" fontSize="29" fill="#3e6b57">protein and iron</text>
        <path d="M954 410c-60-6-120-36-172-76" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" markerEnd="url(#arrow)" />

        <text x="40" y="560">leafy greens</text><text x="40" y="596" fontSize="29" fill="#3e6b57">60 g kale, managu and terere</text><text x="40" y="628" fontSize="29" fill="#3e6b57">= vitamins A and C</text>
        <path d="M228 548c80-4 150-20 208-56" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" markerEnd="url(#arrow)" />

        <text x="800" y="668">onion and tomato</text><text x="800" y="704" fontSize="29" fill="#3e6b57">20 g, cooked into the stew</text>
        <path d="M792 660c-34-10-56-40-66-86" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" markerEnd="url(#arrow)" />
      </g>
    </svg>
    <ul className="plate-list">{items.map(i => <li key={i.id}><strong>{i.title}</strong><span>{i.amount}</span><p>{i.note}</p></li>)}</ul>
    <figcaption id="plate-caption">Per pupil, per school day. Kenya's standard school ration of cereal, pulses, oil and salt covers about a third of a child's daily energy but has no vegetables or fruit. National guidelines call for three to four food groups, and this plate has four.</figcaption>
  </figure>;
}
