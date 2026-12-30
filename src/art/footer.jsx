import { C, Handset, In, Line, Panel, Person, phoneArm, Pt, Svg, T, Tee, Thread } from './base.jsx'
import { Truck } from './scenes.jsx'

/* A buyer writes, our team answers: the message travels along the thread. */
export const Hello = () => (
  <Svg vb="0 0 600 360">
    <In><Person x={112} y={262} s={1.45} style="long" top={C.cream} skin="#D9A27C" hair="#5A3A26" legs={false} r={[[23, -36], [44, -14], [34, 10]]} /></In>
    <In delay={0.2}><g transform="translate(976 0) scale(-1 1)"><Person x={488} y={262} s={1.45} style="scarf" veil={C.leaf} top={C.dark} legs={false} r={phoneArm} hold={<Handset />} delay={1.4} /></g></In>
    <In delay={0.1}><rect x="28" y="298" width="196" height="18" rx="9" fill={C.ink} /><rect x="376" y="298" width="196" height="18" rx="9" fill={C.ink} /><path d="M150,298 l12,-46 h58 l-12,46Z" fill={C.moss} /></In>
    <In delay={0.6}><Panel x={176} y={34} w={176} h={88} r={18} /><path d="M196,116 l-14,24 l36,-20Z" fill="#fff" /><Tee x={222} y={78} s={0.44} fill={C.moss} mark={C.leaf} /><T x={264} y={74} s={16}>Can you</T><T x={264} y={96} s={16}>make this?</T></In>
    <In delay={1.5}><rect x="262" y="146" width="142" height="58" rx="18" fill={C.dark} className="lift" /><path d="M384,196 l20,22 l-2,-34Z" fill={C.dark} /><T x={333} y={181} s={17} fill="#fff" a="middle">Yes, let’s talk</T></In>
    <Line delay={0.9} dur={1.6} w={4} d="M228,284 Q300,220 372,284" /><Pt x={228} y={284} r={8} delay={0.9} /><Pt x={372} y={284} r={8} delay={1.8} />
    <g className="letter"><rect x="-19" y="-13" width="38" height="26" rx="5" fill="#fff" className="lift-s" /><path d="M-17,-10 L0,3 L17,-10" fill="none" stroke={C.moss} strokeWidth="3" strokeLinejoin="round" /></g>
  </Svg>
)

const g = '#2f7049', d = '#245638', lit = '#e9d9a6'
const Windows = ({ x, y, c, r, w = 14, h = 16, gx = 26, gy = 30 }) => Array.from({ length: c * r }, (_, i) => <rect key={i} x={x + (i % c) * gx} y={y + Math.floor(i / c) * gy} width={w} height={h} rx="3" fill={(i * 7) % 5 < 2 ? lit : '#4d8f66'} className={(i * 7) % 5 === 1 ? 'glow' : ''} style={{ animationDelay: `${-i * 1.3}s` }} />)
const Tree = ({ x, s = 1 }) => <g transform={`translate(${x} 214) scale(${s})`}><path d="M0,0 V-34" stroke={g} strokeWidth="5" strokeLinecap="round" /><path d="M0,-18 q-24,-8 -20,-40 q26,6 20,40 M0,-22 q24,-8 20,-44 q-26,8 -20,44" fill={C.moss} /></g>

/* From the factory in Gazipur, past the office in Dhaka, to the port and the shop. */
export const Landscape = () => (
  <Svg vb="0 0 1440 260" preserveAspectRatio="xMidYMax slice">
    <path d="M0,214 V150 Q180,96 380,140 T760,128 T1130,136 T1440,112 V214Z" fill={d} opacity=".55" />
    <In><path d="M96,214 V112 l62,-34 v34 l62,-34 v34 l62,-34 v34 h50 V214Z" fill={g} /><path d="M298,112 V44 h22 V112Z" fill={d} /><Windows x={118} y={132} c={8} r={2} /></In>
    <In delay={0.15}><rect x="560" y="52" width="104" height="162" rx="8" fill={g} /><rect x="672" y="96" width="86" height="118" rx="8" fill={d} /><Windows x={578} y={70} c={3} r={4} /><Windows x={688} y={114} c={2} r={3} gx={32} /></In>
    <In delay={0.3}><path d="M930,214 V70 M930,78 H1060 M930,78 L896,100 M1036,78 V122" stroke={g} strokeWidth="9" strokeLinecap="round" fill="none" /><rect x="1010" y="122" width="54" height="26" rx="4" fill={C.leaf} /><rect x="962" y="186" width="64" height="28" rx="4" fill={C.moss} /><rect x="1030" y="186" width="64" height="28" rx="4" fill={g} /><rect x="996" y="156" width="64" height="28" rx="4" fill={d} /></In>
    <In delay={0.45}><rect x="1212" y="116" width="156" height="98" rx="8" fill={g} /><rect x="1228" y="152" width="80" height="50" rx="5" fill={lit} /><rect x="1322" y="152" width="32" height="62" rx="5" fill={d} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${1202 + i * 29.4},104 h29.4 v28 a14.7,12 0 0 1 -29.4,0Z`} fill={i % 2 ? C.cream : C.moss} />)}<Tee x={1268} y={176} s={0.34} fill={C.dark} /></In>
    {[[40, 1], [400, 1.1], [470, 0.8], [820, 1.1], [862, 0.75], [1140, 1], [1404, 0.9]].map(([x, s]) => <Tree key={x} x={x} s={s} />)}
    <Thread delay={0.6} w={3} r={8} stroke={C.leaf} pts={[[220, 34], [612, 22], [930, 40], [1290, 66]]} />
    <rect y="212" width="1440" height="48" fill="#0c2316" /><path d="M0,237 H1440" stroke="#fff" strokeOpacity=".35" strokeWidth="3" strokeDasharray="26 22" />
    <g className="haul"><Truck x={640} y={232} s={0.9} /></g>
  </Svg>
)
