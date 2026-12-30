import { createContext, useContext, useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

export const C = { ink: '#10291A', dark: '#1B432C', moss: '#3F8A5C', leaf: '#8CC04B', pale: '#D5E6D8', mist: '#EAF1EB', line: '#C4D4C8', soft: '#47604F', white: '#fff', pt: '#F58432', cream: '#F1E7CF' }
const ease = [0.22, 0.8, 0.24, 1]
/* How fast a drawing plays: 2 is twice as fast. */
export const Speed = createContext(1)
const useTime = (delay, duration) => { const v = useContext(Speed); return { delay: delay / v, duration: duration / v } }

/* Every drawing plays once when it comes into view: lines draw, points pop, bars grow. */
export function Svg({ vb = '0 0 480 300', children, className, now, ...rest }) {
  const ref = useRef(), seen = useInView(ref), still = useReducedMotion()
  const on = now ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, amount: 0.35 } }
  return <motion.svg ref={ref} viewBox={vb} className={`${className || ''} ${seen ? '' : 'asleep'}`} aria-hidden="true" {...rest} initial={still ? 'show' : 'hide'} {...on} transition={{ staggerChildren: 0.05 }}>{children}</motion.svg>
}
export const Line = ({ d, stroke = C.moss, w = 2.5, delay = 0, dur = 1.1, ...r }) => { const t = useTime(delay, dur); return <motion.path d={d} fill="none" stroke={stroke} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" variants={{ hide: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1, transition: { ...t, ease, opacity: { duration: 0.01, delay: t.delay } } } }} {...r} /> }
export const Pt = ({ x, y, r = 6, delay = 0 }) => { const t = useTime(delay, 1); return <motion.circle cx={x} cy={y} r={r} fill={C.pt} stroke="#fff" strokeWidth={r * 0.4} variants={{ hide: { scale: 0 }, show: { scale: 1, transition: { type: 'spring', stiffness: 170, damping: 17, delay: t.delay } } }} /> }
export const Bar = ({ x, y, w, h, fill = C.moss, delay = 0, up, rx = 4 }) => { const t = useTime(delay, 1); return <motion.rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} style={up ? { originY: 1 } : { originX: 0 }} variants={{ hide: up ? { scaleY: 0 } : { scaleX: 0 }, show: { ...(up ? { scaleY: 1 } : { scaleX: 1 }), transition: { ...t, ease } } }} /> }
export const In = ({ delay = 0, y = 18, children }) => { const t = useTime(delay, 0.9); return <motion.g variants={{ hide: { opacity: 0, y }, show: { opacity: 1, y: 0, transition: { ...t, ease } } }}>{children}</motion.g> }
export const T = ({ x, y, s = 15, w = 500, fill = C.ink, a = 'start', children }) => <text x={x} y={y} fontSize={s} fontWeight={w} fill={fill} textAnchor={a}>{children}</text>
export const Panel = ({ x, y, w, h, r = 14, fill = '#fff' }) => <>{[[-3, 5, 10], [-1, 5, 6], [1, 4, 3]].map(([o, d, e], i) => <rect key={i} x={x + o} y={y + d} width={w - o * 2} height={h + e - d + 6} rx={r + 3 - i} fill={C.dark} opacity=".055" />)}<rect x={x} y={y} width={w} height={h} rx={r} fill={fill} /></>
/* Points joined by a line, in one go. */
export const Thread = ({ pts, delay = 0, r = 5.5, stroke, w }) => <><Line d={'M' + pts.map((p) => p.join(',')).join('L')} delay={delay} stroke={stroke} w={w} /><path className="flow" d={'M' + pts.map((p) => p.join(',')).join('L')} pathLength="100" strokeWidth={(w || 2.5) + 1} style={{ animationDelay: `${delay + 1.4}s` }} />{pts.map(([x, y], i) => <Pt key={i} x={x} y={y} r={r} delay={delay + 0.15 + i * 0.12} />)}</>

export const TEE = 'M-20,-44 L-46,-34 L-74,-4 L-54,16 L-42,6 L-42,58 Q-42,62 -38,62 L38,62 Q42,62 42,58 L42,6 L54,16 L74,-4 L46,-34 L20,-44 Q0,-26 -20,-44Z'
export const Tee = ({ x, y, s = 1, fill = C.moss, mark, stripes }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={TEE} transform="translate(0 5)" fill={C.dark} opacity=".13" /><path d={TEE} fill={fill} />
    <path d="M-20,-44 Q0,-26 20,-44" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="4" />
    {stripes && [-2, 14, 30, 46].map((v) => <rect key={v} x="-42" y={v} width="84" height="6" fill="#fff" opacity=".35" />)}
    {mark && <path d="M-14,14 Q-12,-10 14,-10 Q14,14 -14,14Z M-14,14 L6,-4" fill={mark} stroke={fill} strokeWidth="1.5" />}
    <path d="M-42,6 L-42,-8 M42,6 L42,-8" stroke="#000" strokeOpacity=".16" strokeWidth="2" />
  </g>
)

/* A simple jointed person. Origin is the hip; arms are [shoulder, elbow, hand]. */
export function Person({ x = 0, y = 0, s = 1, skin = '#B67A54', hair = '#2B1C15', top = C.moss, style = 'short', veil = C.leaf, l, r, legs = true, pants = C.ink, mood = 'smile', hold, delay = 0 }) {
  const L = l || [[-23, -36], [-34, -8], [-25, 18]], R = r || [[23, -36], [34, -8], [25, 18]]
  const arm = ([a, b, c], k) => {
    return <g key={k} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={`M${a}L${b}L${c}`} stroke={skin} strokeWidth="10" /><path d={`M${a}L${b}`} stroke={top} strokeWidth="15" /><path d={`M${a}L${b}`} stroke="#000" strokeOpacity=".07" strokeWidth="15" /><circle cx={c[0]} cy={c[1]} r="6.5" fill={skin} /></g>
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}><g className="bob" style={{ animationDelay: `${-delay}s` }}>
      {legs && <g strokeLinecap="round" fill="none"><path d="M-10,20 L-12,84 M10,20 L12,84" stroke={pants} strokeWidth="18" /><path d="M-19,94 L-9,94 M9,94 L19,94" stroke={C.cream} strokeWidth="9" /></g>}
      {style === 'scarf' && <path d="M-25,-88 Q-24,-112 0,-112 Q24,-112 25,-88 Q26,-62 32,-40 L-32,-40 Q-26,-62 -25,-88Z" fill={veil} />}
      {style === 'long' && <path d="M-23,-86 Q-24,-110 0,-110 Q24,-110 23,-86 L26,-46 L-26,-46Z" fill={hair} />}
      <path d="M-28,-32 Q-28,-50 -10,-50 H10 Q28,-50 28,-32 L25,28 H-25Z" fill={top} />
      <rect x="-7" y="-64" width="14" height="19" rx="7" fill={skin} /><path d="M-7,-58 Q0,-51 7,-58 L7,-55 Q0,-48 -7,-55Z" fill="#000" opacity=".12" />
      <ellipse cx="0" cy="-82" rx="18.5" ry="21" fill={skin} />
      {style === 'short' && <path d="M-20,-82 Q-23,-108 0,-108 Q23,-108 20,-82 Q17,-95 8,-97 Q-10,-95 -14,-93 Q-18,-90 -20,-82Z" fill={hair} />}
      {style === 'long' && <path d="M-20,-80 Q-22,-108 0,-108 Q22,-108 20,-80 Q16,-96 0,-98 Q-15,-96 -20,-80Z" fill={hair} />}
      {style === 'bun' && <><circle cx="0" cy="-112" r="9" fill={hair} /><path d="M-20,-82 Q-22,-108 0,-108 Q22,-108 20,-82 Q14,-98 0,-98 Q-14,-98 -20,-82Z" fill={hair} /></>}
      {style === 'scarf' && <path d="M-22,-76 Q-25,-110 0,-110 Q25,-110 22,-76 Q19,-97 0,-98 Q-19,-97 -22,-76Z M-20,-68 Q0,-48 20,-68 L30,-44 Q0,-32 -30,-44Z" fill={veil} />}
      <g fill={C.ink}><circle cx="-7" cy="-81" r="2.1" /><circle cx="7" cy="-81" r="2.1" /></g>
      <g fill="none" stroke={C.ink} strokeWidth="1.8" strokeLinecap="round">
        {mood === 'worry' ? <path d="M-11,-89 L-4,-91.5 M11,-89 L4,-91.5 M-5,-69 Q0,-73 5,-69" /> : <path d="M-11,-89 Q-7,-92 -4,-90 M11,-89 Q7,-92 4,-90 M-6,-73 Q0,-67 6,-73" />}
      </g>
      {hold}
      {arm(L, 'l')}{arm(R, 'r')}
    </g></g>
  )
}
export const phoneArm = [[23, -36], [40, -30], [21, -74]]
export const Handset = () => <rect x="17" y="-92" width="9" height="26" rx="3" fill={C.ink} transform="rotate(8 21 -78)" />
export const waveArm = [[23, -36], [42, -52], [46, -84]]
