import { Film } from './film.jsx'
import { C, Handset, In, Line, Panel, Person, phoneArm, Pt, T, Tee, Thread, waveArm } from './base.jsx'

const buyer = { style: 'long', top: C.cream, skin: '#D9A27C', hair: '#5A3A26' }
const Table = ({ x, w, y = 430 }) => <><rect x={x} y={y} width={w} height="22" rx="11" fill={C.ink} /><path d={`M${x + 40},${y + 20} V520 M${x + w - 40},${y + 20} V520`} stroke={C.ink} strokeWidth="13" strokeLinecap="round" /></>

const Problem = () => <>
  <In><Person {...buyer} x={300} y={388} s={2.1} mood="worry" legs={false} l={[[-23, -36], [-44, -8], [-30, 2]]} r={[[23, -36], [42, -44], [19, -68]]} /><Table x={90} w={420} /></In>
  {[[590, 70, 'Supplier one'], [690, 200, 'Supplier two'], [590, 330, 'Supplier three']].map(([x, y, t], i) => <In key={t} delay={0.35 + i * 0.25}><Panel x={x} y={y} w={236} h={96} r={18} /><circle cx={x + 40} cy={y + 48} r="20" fill={C.pale} /><T x={x + 40} y={y + 56} s={24} a="middle">?</T><T x={x + 74} y={y + 42} s={21}>{t}</T><T x={x + 74} y={y + 70} s={18} fill={C.soft}>No date yet</T></In>)}
  <Line delay={0.7} d="M400,230 L540,118" stroke={C.leaf} strokeDasharray="1 13" w={4} /><Line delay={0.9} d="M410,260 L640,248" stroke={C.leaf} strokeDasharray="1 13" w={4} /><Line delay={1.1} d="M400,300 L540,376" stroke={C.leaf} strokeDasharray="1 13" w={4} />
  <Pt x={548} y={112} delay={1.2} r={9} /><Pt x={650} y={248} delay={1.4} r={9} /><Pt x={548} y={382} delay={1.6} r={9} />
</>
const Call = () => <>
  <In><rect x="60" y="60" width="380" height="420" rx="30" fill={C.moss} opacity=".55" /><Person {...buyer} x={250} y={384} s={2.2} legs={false} r={phoneArm} hold={<Handset />} /><Table x={90} w={320} /></In>
  <In delay={0.25}><rect x="520" y="60" width="380" height="420" rx="30" fill={C.leaf} opacity=".42" /><g transform="translate(1420 0) scale(-1 1)"><Person x={710} y={384} s={2.2} style="scarf" veil={C.dark} top="#fff" legs={false} r={phoneArm} hold={<Handset />} delay={1.4} /></g><Table x={550} w={320} /></In>
  <Thread delay={0.7} w={5} r={10} stroke="#fff" pts={[[336, 200], [410, 130], [480, 160], [550, 130], [624, 200]]} />
</>
const Meeting = () => <>
  <In><Panel x={310} y={44} w={340} h={236} r={22} /><Tee x={410} y={156} s={1.25} fill={C.moss} mark={C.leaf} /></In>
  <Thread delay={0.6} w={4} r={8} pts={[[448, 110], [530, 96]]} /><Thread delay={0.8} w={4} r={8} pts={[[462, 172], [530, 160]]} /><Thread delay={1} w={4} r={8} pts={[[450, 228], [530, 224]]} />
  <T x={546} y={103} s={20}>Fabric</T><T x={546} y={167} s={20}>Fit</T><T x={546} y={231} s={20}>Colour</T>
  <In delay={0.2}><Person {...buyer} x={196} y={390} s={2} legs={false} r={[[23, -36], [50, -30], [66, -52]]} /></In>
  <In delay={0.35}><Person x={764} y={390} s={2} style="scarf" veil={C.leaf} top="#fff" legs={false} l={[[-23, -36], [-48, -26], [-66, -46]]} delay={1.2} /></In>
  <In><Table x={80} w={800} />{[C.leaf, C.cream, C.moss].map((c, i) => <rect key={c} x={420 + i * 44} y="408" width="36" height="22" rx="4" fill={c} />)}</In>
</>
const Result = () => <>
  <In><rect x="330" y="80" width="560" height="410" rx="22" fill="#fff" /><rect x="360" y="180" width="500" height="280" rx="14" fill={C.pale} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${312 + i * 49.6},62 h49.6 v52 a24.8,22 0 0 1 -49.6,0Z`} fill={i % 2 ? C.cream : C.moss} />)}</In>
  <Line d="M390,214 H832" stroke={C.ink} w={7} delay={0.3} />
  {[C.dark, C.leaf, C.moss, C.dark].map((c, i) => <In key={i} delay={0.4 + i * 0.14} y={-20}><path d={`M${444 + i * 112},214 v14`} stroke={C.ink} strokeWidth="5" /><Tee x={444 + i * 112} y={284} s={1.06} fill={c} mark={i % 2 ? undefined : C.leaf} stripes={i === 1} /></In>)}
  {[444, 556, 668, 780].map((x, i) => <Pt key={x} x={x} y={214} r={9} delay={0.9 + i * 0.1} />)}
  <In delay={0.3}><Person {...buyer} x={190} y={358} s={1.6} pants={C.moss} r={waveArm} /></In>
  <Thread delay={1} w={5} r={9} stroke={C.leaf} pts={[[60, 120], [150, 76], [262, 128], [390, 214]]} />
</>
const chapters = [
  ['The problem', 'One collection, three suppliers, and nobody can give the buyer a delivery date.', Problem],
  ['The call', 'The buyer calls us with the design, the quantities and the date it has to be in store.', Call],
  ['The meeting', 'We agree the fabric, the fit and the colour together before production starts.', Meeting],
  ['The result', 'Yarn, fabric, sewing and shipping stay with one group, and the collection arrives together.', Result],
]

export const Story = () => <Film chapters={chapters} chip="An illustrated example" name="story" time={3} speed={2.2} />
