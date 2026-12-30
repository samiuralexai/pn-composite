import { Bar, C, In, Line, Panel, Person, Pt, T, Tee, Thread } from './base.jsx'
import { Tick } from './scenes.jsx'

const Floor = ({ y = 508 }) => <ellipse cx="480" cy={y} rx="430" ry="20" fill={C.moss} opacity=".22" />
const stitches = (x, y, cols, rows, u) => Array.from({ length: rows }, (_, r) => <path key={r} d={`M${x},${y + r * u}` + ` l${u / 2},${u / 2} l${u / 2},${-u / 2}`.repeat(cols)} fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth={u / 7} strokeLinecap="round" />)

const Innovation = () => <>
  <Floor />
  <In><Panel x={330} y={50} w={570} h={400} r={22} /><T x={362} y={96} s={24}>Next collection, demo</T></In>
  <g className="pick"><rect x="362" y="122" width="158" height="190" rx="18" fill={C.pale} /></g>
  <In delay={0.3}><g transform="translate(441 212) scale(.95)"><path d="M-20,-44 L-46,-34 L-74,-4 L-54,16 L-42,6 L-42,62 L42,62 L42,6 L54,16 L74,-4 L46,-34 L20,-44 Q0,-26 -20,-44Z" fill="none" stroke={C.dark} strokeWidth="2.5" strokeDasharray="6 5" /></g></In>
  <In delay={0.5}><Tee x={615} y={212} s={0.95} fill={C.leaf} stripes /></In><In delay={0.7}><Tee x={789} y={212} s={0.95} fill={C.dark} mark={C.leaf} /></In>
  <Thread delay={0.8} w={4} r={10} pts={[[441, 356], [615, 356], [789, 356]]} />
  {['Sketch', 'Sample', 'New style'].map((t, i) => <T key={t} x={441 + i * 174} y={404} s={22} a="middle">{t}</T>)}
  <In delay={0.15}><Person x={176} y={340} s={1.75} style="long" top={C.leaf} skin="#C48A62" pants={C.dark} r={[[23, -36], [50, -46], [80, -62]]} /></In>
</>
const Quality = () => <>
  <In><rect x="60" y="80" width="500" height="380" rx="20" fill={C.moss} className="lift" />{stitches(76, 102, 18, 13, 26)}</In>
  <In delay={0.4}><g className="scan"><circle cx="210" cy="220" r="92" fill="#fff" /><circle cx="210" cy="220" r="82" fill={C.dark} /><g clipPath="url(#lens)">{stitches(126, 150, 3, 4, 56)}</g><path d="M274,286 L330,344" stroke={C.ink} strokeWidth="24" strokeLinecap="round" /></g><clipPath id="lens"><circle cx="210" cy="220" r="80" /></clipPath></In>
  <In delay={0.3}><Panel x={610} y={80} w={290} h={380} r={22} /><T x={642} y={128} s={24}>Quality check, demo</T></In>
  <Line delay={0.7} dur={2} w={4} d="M660,180 V414" />
  {['Yarn', 'Fabric', 'Seams', 'Finish'].map((t, i) => <In key={t} delay={0.8 + i * 0.4} y={8}><g transform={`translate(660 ${180 + i * 78}) scale(1.9)`}><Tick x={0} y={0} c={i % 2 ? C.moss : C.dark} /></g><T x={698} y={188 + i * 78} s={23}>{t}</T></In>)}
</>
const People = () => <>
  <In><Panel x={330} y={40} w={560} h={270} r={22} /><T x={362} y={86} s={24}>Skills training</T></In>
  {[50, 82, 116, 154].map((h, i) => <Bar key={h} up x={400 + i * 116} y={284 - h} w={72} h={h} fill={i % 2 ? C.moss : C.leaf} delay={0.4 + i * 0.2} rx={10} />)}
  <Thread delay={0.9} w={4} r={9} pts={[[436, 212], [552, 180], [668, 146], [784, 108]]} />
  <In delay={0.1}><Person x={176} y={330} s={1.75} style="scarf" veil={C.leaf} top={C.dark} pants={C.ink} r={[[23, -36], [52, -44], [82, -58]]} /></In>
  {[[450, 'short', C.moss, '#9A6341'], [610, 'bun', C.cream, '#C48A62'], [770, 'scarf', '#fff', '#B67A54']].map(([x, st, t, sk], i) => <In key={x} delay={0.4 + i * 0.15}><Person x={x} y={448} s={1.3} style={st} top={t} skin={sk} veil={C.moss} legs={false} delay={i * 1.1} /></In>)}
  <In><rect x="350" y="472" width="520" height="22" rx="11" fill={C.ink} /></In>
</>
const Sustainability = () => <>
  <Floor />
  <circle cx="120" cy="96" r="46" fill={C.leaf} opacity=".6" />
  <In y={-20}><path d="M250,120 a34,34 0 0 1 10,-66 a52,52 0 0 1 98,-8 a38,38 0 0 1 30,74Z" fill="#fff" className="lift" /></In>
  <g className="rain">{[262, 296, 330, 364].map((x, i) => <path key={x} style={{ animationDelay: `${-i * 0.45}s` }} d={`M${x},132 q9,13 0,20 q-9,-7 0,-20Z`} fill={C.moss} />)}</g>
  <In><rect x="90" y="270" width="500" height="236" rx="14" fill="#fff" className="lift" /><rect x="74" y="250" width="532" height="28" rx="14" fill={C.dark} />{Array.from({ length: 10 }, (_, i) => <rect key={i} x={122 + (i % 5) * 90} y={306 + Math.floor(i / 5) * 84} width="60" height="54" rx="9" fill={C.pale} />)}</In>
  {[116, 164, 212].map((x, i) => <In key={x} delay={0.3 + i * 0.12}><path d={`M${x},250 v-22 M${x},234 q-26,-4 -24,-36 q27,4 24,36 M${x},234 q26,-4 24,-40 q-27,6 -24,40`} fill={i % 2 ? C.moss : C.leaf} stroke={C.moss} strokeWidth="2.5" /></In>)}
  {[400, 484].map((x, i) => <In key={x} delay={0.6 + i * 0.12}><path d={`M${x},242 l24,-52 h62 l-24,52Z`} fill={C.dark} /><path d={`M${x + 12},216 h62 M${x + 55},190 l-24,52`} stroke={C.leaf} strokeWidth="2.5" /></In>)}
  <In delay={0.4}><Panel x={650} y={80} w={250} h={380} r={22} /><T x={682} y={128} s={24}>Water loop</T></In>
  <Thread delay={0.8} w={4} r={10} pts={[[775, 172], [852, 240], [824, 340], [726, 340], [698, 240], [775, 172]]} /><path d="M775,226 q30,40 0,64 q-30,-24 0,-64Z" fill={C.moss} />
  <T x={775} y={414} s={21} a="middle" fill={C.soft}>Used, cleaned, reused</T>
</>
const Partnership = () => <>
  <Floor y={516} />
  <circle cx="480" cy="256" r="226" fill="#fff" opacity=".55" />
  <g fill="none" stroke={C.moss} strokeOpacity=".35" strokeWidth="2.5"><circle cx="480" cy="256" r="226" /><ellipse cx="480" cy="256" rx="112" ry="226" /><path d="M254,256 H706 M286,142 H674 M286,370 H674" /></g>
  <In delay={0.1}><Person x={370} y={336} s={1.85} style="scarf" veil={C.moss} top={C.dark} pants={C.ink} r={[[23, -36], [42, -20], [58, -26]]} /></In>
  <In delay={0.3}><Person x={590} y={336} s={1.85} top={C.leaf} skin="#D9A27C" hair="#5A3A26" pants={C.dark} delay={1.3} l={[[-23, -36], [-42, -20], [-58, -26]]} /></In>
  <Pt x={480} y={288} r={12} delay={0.9} />
  <Line delay={0.7} dur={1.8} w={4} d="M150,216 Q250,40 480,40 T810,216" /><Pt x={150} y={216} r={11} delay={0.7} /><Pt x={480} y={40} r={11} delay={1.3} /><Pt x={810} y={216} r={11} delay={1.9} />
  {[[56, 'Suppliers'], [716, 'Customers']].map(([x, t], i) => <In key={t} delay={1 + i * 0.7}><Panel x={x} y={246} w={188} h={74} r={18} /><T x={x + 94} y={291} s={23} a="middle">{t}</T></In>)}
</>
const Efficiency = () => <>
  <In><circle cx="196" cy="180" r="118" fill="#fff" className="lift" /><circle cx="196" cy="180" r="100" fill={C.pale} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M196,92 V104" stroke={C.dark} strokeWidth="5" strokeLinecap="round" transform={`rotate(${i * 30} 196 180)`} />)}<path d="M196,180 V128" stroke={C.dark} strokeWidth="9" strokeLinecap="round" transform="rotate(60 196 180)" /><g className="tick-hand"><path d="M196,180 V104" stroke={C.moss} strokeWidth="6" strokeLinecap="round" /></g><circle cx="196" cy="180" r="11" fill={C.pt} stroke="#fff" strokeWidth="4" /></In>
  <In delay={0.2}><Panel x={370} y={56} w={530} h={250} r={22} /><T x={402} y={102} s={24}>Line output, demo</T></In>
  {[52, 70, 88, 110, 134].map((h, i) => <Bar key={h} up x={424 + i * 92} y={280 - h} w={58} h={h} fill={i % 2 ? C.moss : C.leaf} delay={0.5 + i * 0.15} rx={9} />)}
  <Thread delay={1} w={4} r={8} pts={[[453, 206], [545, 188], [637, 170], [729, 146], [821, 120]]} />
  <g className="belt">{Array.from({ length: 7 }, (_, i) => <Tee key={i} x={-90 + i * 180} y={386} s={0.9} fill={[C.dark, C.leaf, C.moss][i % 3 === 0 ? 0 : 2]} mark={C.leaf} />)}</g>
  <rect x="-20" y="446" width="1000" height="30" rx="15" fill={C.ink} />{Array.from({ length: 11 }, (_, i) => <circle key={i} cx={i * 96} cy="461" r="8" fill={C.line} />)}
</>
export const goalArt = [Innovation, Quality, People, Sustainability, Partnership, Efficiency]
