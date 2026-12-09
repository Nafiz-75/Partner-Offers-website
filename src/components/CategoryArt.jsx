import { m as motion } from 'motion/react'

// Six hand-built illustrations. Strokes draw themselves in; fills idle with small, looping life.
const INK = '#17130F'
const CREAM = '#FFF7E8'

const Draw = ({ d, delay = 0, w = 5, fill = 'none', stroke = INK, dur = 1.3, ...rest }) => (
  <motion.path
    d={d} fill={fill} stroke={stroke} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"
    initial={{ pathLength: 0, opacity: 0 }}
    whileInView={{ pathLength: 1, opacity: 1 }}
    viewport={{ once: true, margin: '-10%' }}
    transition={{ duration: dur, delay, ease: [0.65, 0, 0.35, 1] }}
    {...rest}
  />
)

const Pop = ({ children, delay = 0, className = '', style }) => (
  <motion.g
    className={className} style={{ transformBox: 'fill-box', transformOrigin: 'center', ...style }}
    initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }}
    viewport={{ once: true, margin: '-10%' }}
    transition={{ type: 'spring', stiffness: 220, damping: 14, delay }}
  >{children}</motion.g>
)

function Lifestyle({ soft }) {
  return (
    <>
      <Pop delay={0.1}><ellipse cx="200" cy="352" rx="110" ry="9" fill={INK} opacity=".18" /></Pop>
      <Pop delay={0.2} className="art-sway"><path d="M118 168h164l14 172a10 10 0 0 1-10 11H114a10 10 0 0 1-10-11z" fill={CREAM} stroke={INK} strokeWidth="5" strokeLinejoin="round" /></Pop>
      <Draw d="M160 170v-34a40 40 0 0 1 80 0v34" delay={0.5} />
      <Pop delay={0.7} className="art-sway"><rect x="136" y="244" width="54" height="40" rx="16" fill={INK} /></Pop>
      <Pop delay={0.78} className="art-sway"><rect x="210" y="244" width="54" height="40" rx="16" fill={INK} /></Pop>
      <Draw d="M190 258q10-9 20 0M136 256l-14-6M264 256l14-6" delay={0.95} w={5} />
      <Pop delay={1}><path className="art-twinkle" d="M318 64l8 24 24 8-24 8-8 24-8-24-24-8 24-8z" fill={INK} /></Pop>
      <Pop delay={1.1}><circle className="art-twinkle d2" cx="86" cy="128" r="10" fill={soft} stroke={INK} strokeWidth="4" /></Pop>
      <Pop delay={1.2}><circle className="art-twinkle d3" cx="92" cy="250" r="6" fill={INK} /></Pop>
    </>
  )
}

function Restaurant({ soft }) {
  return (
    <>
      <Pop delay={0.1}><ellipse cx="200" cy="344" rx="130" ry="10" fill={INK} opacity=".18" /></Pop>
      <Pop delay={0.2}><circle cx="200" cy="230" r="108" fill={CREAM} stroke={INK} strokeWidth="5" /></Pop>
      <Draw d="M200 152a78 78 0 1 1 0 156a78 78 0 0 1 0-156" delay={0.5} w={3} />
      <Pop delay={0.9}><circle cx="176" cy="222" r="24" fill="#E8452C" stroke={INK} strokeWidth="4" /></Pop>
      <Pop delay={1.0}><circle cx="226" cy="246" r="17" fill="#3D7A4A" stroke={INK} strokeWidth="4" /></Pop>
      <Pop delay={1.1}><circle cx="212" cy="200" r="12" fill={soft} stroke={INK} strokeWidth="4" /></Pop>
      <Draw d="M52 112v54a14 14 0 0 0 28 0v-54M66 112v54M66 180v150" delay={0.4} />
      <Draw d="M340 112c24 26 24 74 0 112v106" delay={0.5} />
      <Draw className="art-steam" d="M172 98q-14-16 0-32t0-30" delay={1.2} w={4} />
      <Draw className="art-steam d2" d="M206 92q-14-16 0-32t0-30" delay={1.3} w={4} />
      <Draw className="art-steam d3" d="M240 98q-14-16 0-32t0-30" delay={1.4} w={4} />
    </>
  )
}

function Automobile({ soft }) {
  return (
    <>
      <Draw className="art-speed" d="M14 232h46M4 258h54M20 282h38" delay={0.9} w={5} />
      <Pop delay={0.15} className="art-bounce">
        <path d="M60 288v-34q0-17 20-22l50-10q22-50 66-52h56q34 2 52 52l36 8q18 6 18 26v32z" fill={CREAM} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <path d="M150 218q14-30 46-32h20v32zM230 186h30q22 3 34 32h-64z" fill={soft} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <circle cx="352" cy="256" r="8" fill="#F4B73F" stroke={INK} strokeWidth="3" />
      </Pop>
      <g className="art-spin" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
        <circle cx="120" cy="290" r="36" fill={INK} /><circle cx="120" cy="290" r="15" fill={CREAM} />
        <path d="M120 276v28M106 290h28" stroke={INK} strokeWidth="4" />
      </g>
      <g className="art-spin" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
        <circle cx="290" cy="290" r="36" fill={INK} /><circle cx="290" cy="290" r="15" fill={CREAM} />
        <path d="M290 276v28M276 290h28" stroke={INK} strokeWidth="4" />
      </g>
      <path className="art-road" d="M0 340H400" stroke={INK} strokeWidth="5" strokeDasharray="26 22" strokeLinecap="round" />
    </>
  )
}

function Hotels({ soft }) {
  const lit = [0, 2, 3, 6, 8, 9, 11]
  return (
    <>
      <Pop delay={0.1}><circle className="art-sun" cx="326" cy="84" r="30" fill="#F4B73F" stroke={INK} strokeWidth="5" /></Pop>
      <Pop delay={0.2}><rect x="104" y="96" width="192" height="244" rx="6" fill={CREAM} stroke={INK} strokeWidth="5" /></Pop>
      <Pop delay={0.5}><rect x="146" y="62" width="108" height="30" rx="7" fill={INK} /><text x="200" y="83" textAnchor="middle" fontFamily="Instrument Sans, sans-serif" fontWeight="700" fontSize="17" letterSpacing="5" fill={CREAM}>HOTEL</text></Pop>
      {Array.from({ length: 12 }).map((_, i) => {
        const c = i % 3, r = Math.floor(i / 3)
        const on = lit.includes(i)
        return (
          <Pop key={i} delay={0.7 + i * 0.05}>
            <rect className={on ? `art-window w${i % 4}` : ''} x={126 + c * 56} y={118 + r * 48} width="34" height="32" rx="5" fill={on ? '#F4B73F' : soft} stroke={INK} strokeWidth="4" />
          </Pop>
        )
      })}
      <Pop delay={1.3}><path d="M176 340v-34a24 24 0 0 1 48 0v34z" fill={INK} /></Pop>
      <Draw d="M60 340h280" delay={0.3} w={5} />
      <Draw d="M200 62V34M200 34l24 8-24 8" delay={1.4} w={4} />
    </>
  )
}

function Beauty({ soft }) {
  const petals = [-64, -32, 0, 32, 64]
  return (
    <>
      <g className="art-breathe" style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}>
        {petals.map((a, i) => (
          <Pop key={a} delay={0.2 + i * 0.12} style={{ transformOrigin: '200px 300px', transformBox: 'view-box' }}>
            <g transform={`rotate(${a} 200 300)`}>
              <ellipse cx="200" cy="222" rx="32" ry="82" fill={i % 2 ? soft : CREAM} stroke={INK} strokeWidth="5" />
            </g>
          </Pop>
        ))}
        <Pop delay={0.9}><circle cx="200" cy="296" r="16" fill="#F4B73F" stroke={INK} strokeWidth="4" /></Pop>
      </g>
      <Draw d="M70 336q32-18 64 0t64 0 64 0 64 0" delay={0.9} w={5} />
      <Draw d="M96 362q28-14 56 0t56 0 56 0" delay={1.1} w={4} />
      <circle className="art-bubble" cx="92" cy="240" r="7" fill="none" stroke={INK} strokeWidth="3.5" />
      <circle className="art-bubble d2" cx="318" cy="210" r="10" fill="none" stroke={INK} strokeWidth="3.5" />
      <circle className="art-bubble d3" cx="338" cy="290" r="5" fill={INK} />
    </>
  )
}

function Travel({ soft }) {
  return (
    <>
      <Pop delay={0.1}><circle className="art-sun" cx="318" cy="84" r="28" fill="#F4B73F" stroke={INK} strokeWidth="5" /></Pop>
      <g className="art-drift"><path d="M60 118a22 22 0 0 1 40-8a18 18 0 0 1 30 12v8H62z" fill={CREAM} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" /></g>
      <g className="art-drift d2"><path d="M232 300a18 18 0 0 1 34-6a16 16 0 0 1 26 10v6h-62z" fill={CREAM} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" /></g>
      <path id="flight" d="M46 310Q190 40 350 228" fill="none" stroke={INK} strokeWidth="4" strokeDasharray="2 14" strokeLinecap="round" />
      <Pop delay={0.8}><path d="M350 228c0-16 24-16 24 0c0 12-12 22-12 30c0-8-12-18-12-30z" fill="#E8452C" stroke={INK} strokeWidth="4" /><circle cx="362" cy="228" r="5" fill={CREAM} /></Pop>
      <g>
        <path d="M-26 -12L28 0L-26 12L-15 0Z" fill={CREAM} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M-15 0L28 0" stroke={INK} strokeWidth="3.5" />
        <animateMotion dur="6s" repeatCount="indefinite" rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".45 0 .55 1"><mpath href="#flight" /></animateMotion>
      </g>
    </>
  )
}

const ARTS = { lifestyle: Lifestyle, restaurant: Restaurant, automobile: Automobile, 'hotels-resorts': Hotels, 'beauty-wellness': Beauty, 'travel-ota': Travel }

export default function CategoryArt({ slug, soft = '#FFC9BC', className = '' }) {
  const Art = ARTS[slug]
  return (
    <svg className={`category-art ${className}`} viewBox="0 0 400 400" role="img" aria-label={`Illustration for ${slug.replace('-', ' ')}`}>
      <Art soft={soft} />
    </svg>
  )
}
