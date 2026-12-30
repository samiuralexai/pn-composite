import { Bar, C, Handset, In, Line, Panel, Person, phoneArm, Pt, Svg, T, Tee, Thread, waveArm } from './base.jsx'

/* The inset picture at the top of a card: a drawing plus one small dark label. */
export const Scene = ({ art: Art, label, className = '' }) => (
  <div className={`scene-box ${className}`}><Art />{label && <span className="chip"><i />{label}</span>}</div>
)
export const Cone = ({ x, y, c, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-13,-52 H13 L30,40 H-30Z" fill={c} className="lift-s" /><path d="M-16,-36 L18,-26 M-19,-18 L21,-8 M-22,0 L25,10 M-25,18 L28,28" stroke="#fff" strokeOpacity=".45" strokeWidth="3" /><rect x="-8" y="-62" width="16" height="12" rx="3" fill={C.cream} /><rect x="-34" y="38" width="68" height="8" rx="4" fill={C.ink} opacity=".85" /></g>
export const Tick = ({ x, y, c = C.moss }) => <><circle cx={x} cy={y} r="9" fill={c} /><path d={`M${x - 4},${y} l3,3.5 l5.5,-7`} fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></>
export const Truck = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="0" y="-62" width="112" height="62" rx="7" fill="#fff" className="lift-s" /><path d="M116,-44 H140 Q147,-44 150,-37 L158,-20 V0 H116Z" fill={C.dark} /><path d="M126,-37 H139 L146,-20 H126Z" fill={C.pale} /><Tee x={56} y={-33} s={0.36} fill={C.moss} /><rect x="-3" y="-3" width="164" height="7" rx="3" fill={C.ink} />{[24, 48, 134].map((c) => <g key={c}><circle cx={c} cy="5" r="12" fill={C.ink} /><circle cx={c} cy="5" r="5" fill={C.line} /></g>)}</g>

export const Spinning = () => (
  <Svg>
    <In><rect x="24" y="226" width="280" height="12" rx="6" fill={C.dark} /></In>
    <In delay={0.1}><Cone x={74} y={180} c={C.moss} /></In><In delay={0.2}><Cone x={160} y={180} c={C.leaf} /></In><In delay={0.3}><Cone x={246} y={180} c={C.dark} /></In>
    <Thread delay={0.5} pts={[[74, 118], [74, 52]]} r={5} /><Thread delay={0.7} pts={[[160, 118], [160, 36]]} r={5} /><Thread delay={0.9} pts={[[246, 118], [246, 52]]} r={5} />
    <Line delay={1.1} d="M74,52 L160,36 L246,52 L330,84" /><Pt x={330} y={84} delay={1.6} />
    <In delay={0.5}><Panel x={306} y={92} w={152} h={150} /><T x={324} y={122} s={16}>Melange shades</T></In>
    {[['Light', 0.9, C.leaf], ['Mid', 0.65, C.moss], ['Deep', 0.4, C.dark]].map(([n, v, c], i) => <g key={n}><T x={324} y={150 + i * 31} s={13} fill={C.soft}>{n}</T><Bar x={324} y={156 + i * 31} w={116 * v} h={8} fill={c} delay={0.9 + i * 0.15} /></g>)}
  </Svg>
)
export const Textile = () => (
  <Svg>
    <In><path d="M52,74 H292 V206 Q250,222 212,208 T132,208 T52,208Z" fill={C.moss} className="lift-s" />{Array.from({ length: 9 }, (_, r) => <path key={r} d={'M52,' + (102 + r * 11.5) + Array.from({ length: 20 }, (_, i) => ` l6,6 l6,-6`).join('')} stroke="#fff" strokeOpacity=".32" fill="none" strokeWidth="2" />)}</In>
    <In delay={0.15}><rect x="34" y="46" width="276" height="44" rx="22" fill={C.dark} /><circle cx="288" cy="68" r="22" fill={C.leaf} /><circle cx="288" cy="68" r="13" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="3" /><circle cx="288" cy="68" r="5" fill={C.ink} /></In>
    <In delay={0.4}><Panel x={318} y={52} w={140} h={124} /><T x={334} y={80} s={16}>Lab dip</T>{[C.leaf, C.moss, C.dark, '#A9CDB4'].map((c, i) => <rect key={c} x={334 + (i % 2) * 56} y={92 + Math.floor(i / 2) * 38} width="48" height="30" rx="6" fill={c} />)}</In>
    <In delay={0.7}><Panel x={262} y={194} w={176} h={66} /><T x={280} y={221} s={14}>Colour match</T><T x={280} y={243} s={14} fill={C.soft}>Shrinkage test</T><Tick x={418} y={216} /><Tick x={418} y={239} /></In>
    <Line delay={0.9} d="M390,107 L300,150" /><Pt x={390} y={107} r={5} delay={0.9} /><Pt x={300} y={150} r={5} delay={1.5} />
  </Svg>
)
export const Garments = () => (
  <Svg>
    <In><Panel x={150} y={30} w={306} h={214} /><circle cx="170" cy="50" r="4" fill={C.line} /><circle cx="184" cy="50" r="4" fill={C.line} /><T x={204} y={55} s={15}>Order tracker, demo</T><path d="M150,68 H456" stroke={C.line} /></In>
    <path d="M228,104 H424" stroke={C.pale} strokeWidth="6" strokeLinecap="round" /><Thread delay={0.5} pts={[[228, 104], [293, 104], [359, 104]]} r={7} w={6} /><circle cx="424" cy="104" r="8" fill="#fff" stroke={C.line} strokeWidth="3" />
    {['Cut', 'Sew', 'Check', 'Pack'].map((t, i) => <T key={t} x={228 + i * 65.3} y={132} s={13} a="middle" fill={C.soft}>{t}</T>)}
    {[['S', 34], ['M', 58], ['L', 70], ['XL', 42]].map(([t, h], i) => <g key={t}><Bar up x={222 + i * 56} y={218 - h} w={32} h={h} fill={i % 2 ? C.moss : C.leaf} delay={0.7 + i * 0.12} rx={6} /><T x={238 + i * 56} y={235} s={12} a="middle" fill={C.soft}>{t}</T></g>)}
    <In delay={0.3} y={-24}><path d="M94,64 V54 Q94,44 104,46 M94,64 L44,92 M94,64 L144,92" stroke={C.ink} strokeWidth="4" fill="none" strokeLinecap="round" /><Tee x={94} y={136} s={1.12} fill={C.dark} mark={C.leaf} /></In>
  </Svg>
)
export const Accessories = () => (
  <Svg>
    <Line delay={0.6} dur={1.6} d="M104,92 C190,20 210,150 268,96 S330,120 322,150" w={3} />
    <In><g className="lift-s"><rect x="58" y="70" width="92" height="118" rx="10" fill={C.moss} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M58,${82 + i * 12} L150,${88 + i * 12}`} stroke="#fff" strokeOpacity=".35" strokeWidth="2.5" />)}<rect x="46" y="56" width="116" height="16" rx="8" fill={C.cream} /><rect x="46" y="186" width="116" height="16" rx="8" fill={C.cream} /></g></In>
    <In delay={0.2}><g className="lift-s"><circle cx="234" cy="186" r="50" fill={C.dark} /><circle cx="234" cy="186" r="38" fill="none" stroke={C.leaf} strokeWidth="3" />{[[-11, -11], [11, -11], [11, 11], [-11, 11]].map(([a, b]) => <circle key={a + '' + b} cx={234 + a} cy={186 + b} r="5.5" fill={C.mist} />)}<path d="M223,175 L245,197 M245,175 L223,197" stroke={C.leaf} strokeWidth="3" /></g></In>
    <In delay={0.4}><Panel x={304} y={58} w={152} h={136} /><T x={322} y={88} s={16}>Trim card</T><Thread delay={0.8} pts={[[328, 112], [328, 140], [328, 168]]} r={5} />{['Sewing thread', 'Tape', 'Elastic'].map((t, i) => <T key={t} x={344} y={117 + i * 28} s={14} fill={C.soft}>{t}</T>)}</In>
    <In delay={0.6}><path d="M286,232 h150" stroke={C.leaf} strokeWidth="26" strokeLinecap="round" /><path d={'M284,232' + ' l6,-7 l6,14 l6,-7'.repeat(8)} stroke="#fff" strokeOpacity=".75" strokeWidth="2" fill="none" /></In>
  </Svg>
)
export const Logistics = () => (
  <Svg>
    <In><Panel x={26} y={28} w={312} h={170} /><path d="M26,120 Q90,70 150,104 T262,86 T338,58 V42 Q338,28 324,28 H40 Q26,28 26,42Z" fill={C.pale} /></In>
    <Thread delay={0.4} pts={[[66, 72], [138, 128], [222, 150], [306, 92]]} r={7} w={3} />
    <T x={80} y={64} s={14}>Gazipur</T><T x={128} y={156} s={14}>Port</T><T x={300} y={76} s={14} a="end">Your store</T>
    <In delay={0.3}><rect x="352" y="22" width="104" height="196" rx="16" fill={C.ink} className="lift" /><rect x="359" y="30" width="90" height="180" rx="10" fill="#fff" /><T x={370} y={56} s={14}>Shipment</T><Thread delay={0.9} pts={[[374, 80], [374, 112], [374, 144]]} r={5} />{['Packed', 'Loaded', 'At sea'].map((t, i) => <T key={t} x={388} y={85 + i * 32} s={13} fill={C.soft}>{t}</T>)}<rect x="369" y="170" width="70" height="26" rx="8" fill={C.dark} /><T x={404} y={188} s={12} fill="#fff" a="middle">Demo</T></In>
    <g className="drive"><Truck x={188} y={254} s={0.92} /></g>
  </Svg>
)
export const Retail = () => (
  <Svg>
    <In><rect x="58" y="62" width="364" height="184" rx="12" fill="#fff" className="lift" /><rect x="80" y="112" width="216" height="118" rx="8" fill={C.pale} /><rect x="318" y="112" width="82" height="134" rx="8" fill={C.dark} /><circle cx="330" cy="182" r="4" fill={C.cream} /></In>
    <In delay={0.15}>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${46 + i * 43.1},44 h43.1 v36 a21.5,18 0 0 1 -43.1,0Z`} fill={i % 2 ? C.cream : C.moss} />)}</In>
    <Line delay={0.4} d="M92,128 H284" stroke={C.ink} w={4} />
    {[C.dark, C.leaf, C.moss].map((c, i) => <In key={c} delay={0.5 + i * 0.12} y={-12}><path d={`M${126 + i * 62},128 v8`} stroke={C.ink} strokeWidth="3" /><Tee x={126 + i * 62} y={164} s={0.56} fill={c} stripes={i === 1} /></In>)}
    <Thread delay={0.9} pts={[[126, 128], [188, 128], [250, 128]]} r={5} />
    <Person x={362} y={196} s={0.62} style="scarf" veil={C.leaf} top={C.cream} r={waveArm} pants={C.moss} />
  </Svg>
)
export const Machine = () => (
  <Svg>
    <In><path d="M96,74 L72,246 M264,74 L288,246" stroke={C.dark} strokeWidth="11" strokeLinecap="round" /><rect x="60" y="64" width="240" height="18" rx="9" fill={C.dark} /></In>
    {[86, 130, 180, 230, 274].map((x, i) => <In key={x} delay={0.1 * i} y={-14}><Cone x={x} y={46} s={0.44} c={i % 2 ? C.leaf : C.moss} /></In>)}
    {[86, 130, 180, 230, 274].map((x, i) => <Line key={x} delay={0.5 + i * 0.08} d={`M${x},82 L${152 + i * 14},128`} w={2} />)}
    <In delay={0.3}><rect x="118" y="128" width="124" height="30" rx="15" fill={C.ink} /><path d="M130,158 H230 L222,236 H138Z" fill={C.moss} />{[170, 182, 194, 206, 218].map((y) => <path key={y} d={`M136,${y} l8,6 l8,-6 l8,6 l8,-6 l8,6 l8,-6 l8,6 l8,-6 l8,6 l8,-6`} stroke="#fff" strokeOpacity=".4" fill="none" strokeWidth="2" />)}</In>
    {[152, 166, 180, 194, 208].map((x, i) => <Pt key={x} x={x} y={143} r={4.5} delay={0.9 + i * 0.08} />)}
    <In delay={0.5}><Panel x={314} y={70} w={144} h={132} /><T x={330} y={98} s={15}>Knit check</T><path d="M330,182 H442" stroke={C.line} strokeWidth="2" /></In><Thread delay={1} pts={[[334, 166], [364, 146], [396, 152], [438, 118]]} r={5} />
  </Svg>
)
export const Product = () => (
  <Svg>
    <In><rect x="196" y="28" width="250" height="196" rx="18" fill={C.ink} className="lift" /><rect x="206" y="38" width="230" height="176" rx="11" fill="#fff" /><T x={224} y={68} s={16}>Final check, demo</T></In>
    {['Measurements', 'Stitching', 'Print and label', 'Packing'].map((t, i) => <In key={t} delay={0.4 + i * 0.15} y={8}><Tick x={234} y={92 + i * 29} c={i % 2 ? C.moss : C.dark} /><T x={254} y={97 + i * 29} s={14} fill={C.soft}>{t}</T></In>)}
    <In delay={0.2}>{[C.dark, C.leaf, C.moss].map((c, i) => <g key={c} transform={`translate(40 ${198 - i * 34})`}><rect width="176" height="32" rx="12" fill={c} className="lift-s" /><path d="M58,2 Q88,22 118,2" stroke="#fff" strokeOpacity=".6" strokeWidth="4" fill="none" /></g>)}</In>
    <Line delay={0.8} d="M128,130 V84" /><Pt x={128} y={132} delay={0.8} /><In delay={1}><path d="M104,46 h48 v38 l-24,14 l-24,-14Z" fill={C.cream} className="lift-s" /></In><Pt x={128} y={84} delay={1.2} r={5} />
  </Svg>
)
export const Care = () => (
  <Svg>
    <In><ellipse cx="190" cy="254" rx="160" ry="12" fill={C.moss} opacity=".22" /></In>
    <In delay={0.1}><Person x={120} y={160} s={0.98} style="scarf" veil={C.moss} top={C.leaf} pants={C.dark} r={[[23, -36], [46, -26], [68, -40]]} /></In>
    <In delay={0.25}><Person x={256} y={160} s={0.98} top="#fff" skin="#9A6341" delay={1.4} l={[[-23, -36], [-46, -22], [-66, -40]]} hold={<path d="M-12,-48 Q-12,-20 2,-18 Q14,-20 12,-48" fill="none" stroke={C.dark} strokeWidth="3" />} /></In>
    <Pt x={188} y={121} delay={0.9} r={7} />
    <In delay={0.5}><Panel x={312} y={50} w={146} h={146} /><path d="M385,68 L418,80 V104 Q418,130 385,142 Q352,130 352,104 V80Z" fill={C.dark} /><path d="M371,104 l10,11 l19,-23" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><T x={385} y={174} s={15} a="middle">Doctor on site</T></In>
  </Svg>
)
export const Green = () => (
  <Svg>
    <In y={-10}><circle cx="70" cy="62" r="24" fill={C.leaf} opacity=".55" /></In>
    <In><rect x="52" y="128" width="250" height="118" rx="8" fill="#fff" className="lift" /><rect x="42" y="116" width="270" height="16" rx="8" fill={C.dark} />{[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={70 + i * 45} y="148" width="32" height="26" rx="5" fill={C.pale} /><rect x={70 + i * 45} y="188" width="32" height="26" rx="5" fill={C.pale} /></g>)}</In>
    {[70, 96, 122].map((x, i) => <In key={x} delay={0.3 + i * 0.1} y={10}><path d={`M${x},116 v-12 M${x},108 q-14,-2 -13,-18 q14,2 13,18 M${x},108 q14,-2 13,-20 q-14,3 -13,20`} fill={i % 2 ? C.moss : C.leaf} stroke={C.moss} strokeWidth="2" /></In>)}
    {[164, 214, 264].map((x, i) => <In key={x} delay={0.5 + i * 0.1} y={10}><path d={`M${x},108 l14,-28 h34 l-14,28Z`} fill={C.dark} /><path d={`M${x + 7},94 h34 M${x + 26},80 l-14,28`} stroke={C.leaf} strokeWidth="1.5" /></In>)}
    <In delay={0.5}><Panel x={326} y={56} w={132} h={170} /><T x={342} y={84} s={15}>Water loop</T></In><Thread delay={0.9} pts={[[392, 104], [430, 134], [416, 178], [368, 178], [354, 134], [392, 104]]} r={5.5} /><path d="M392,126 q14,18 0,30 q-14,-12 0,-30Z" fill={C.moss} />
  </Svg>
)

export const Campus = () => (
  <Svg>
    <In><ellipse cx="240" cy="256" rx="220" ry="13" fill={C.moss} opacity=".22" /></In>
    <In delay={0.1}><path d="M36,152 L92,108 L148,152 V252 H36Z" fill="#fff" className="lift-s" /><path d="M26,156 L92,102 L158,156" fill="none" stroke={C.moss} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />{[[56, 168], [100, 168]].map(([x, y]) => <rect key={x} x={x} y={y} width="28" height="26" rx="5" fill={C.pale} />)}<rect x="78" y="208" width="28" height="44" rx="5" fill={C.dark} /></In>
    <In delay={0.25}><rect x="184" y="112" width="112" height="140" rx="9" fill={C.dark} className="lift-s" /><path d="M240,128 v32 M224,144 h32" stroke="#fff" strokeWidth="9" strokeLinecap="round" />{[0, 1, 2].map((i) => <rect key={i} x={198 + i * 31} y="178" width="22" height="22" rx="4" fill={C.leaf} />)}<rect x="225" y="214" width="30" height="38" rx="5" fill={C.pale} /></In>
    <In delay={0.4}><rect x="330" y="146" width="126" height="106" rx="9" fill="#fff" className="lift-s" /><path d="M322,148 L393,108 L464,148Z" fill={C.leaf} />{[0, 1, 2, 3].map((i) => <rect key={i} x={344 + i * 28} y="164" width="12" height="70" rx="5" fill={C.pale} />)}<rect x="340" y="236" width="106" height="16" rx="5" fill={C.moss} /></In>
    <Thread delay={0.8} w={3} r={7} pts={[[92, 74], [240, 48], [393, 74]]} />
  </Svg>
)

/* Larger opening pictures, one per page */
const Ground = ({ y = 432, w = 560 }) => <In y={0}><ellipse cx="300" cy={y} rx={w / 2} ry="18" fill={C.moss} opacity=".2" /></In>
export const HeadAbout = () => (
  <Svg vb="0 0 600 470" now>
    <circle cx="300" cy="226" r="196" fill="#fff" opacity=".6" /><Ground />
    <In delay={0.2}><Person x={124} y={296} s={1.36} hair="#E4E7E2" skin="#A86D48" top={C.dark} pants={C.soft} r={[[23, -36], [44, -20], [62, -30]]} /></In>
    <In delay={0.4}><Person x={300} y={296} s={1.36} top={C.moss} skin="#B67A54" delay={1} l={[[-23, -36], [-46, -20], [-62, -30]]} r={[[23, -36], [46, -20], [62, -30]]} /></In>
    <In delay={0.6}><Person x={476} y={296} s={1.36} style="long" top={C.leaf} skin="#C48A62" delay={2} l={[[-23, -36], [-44, -20], [-62, -30]]} r={waveArm} /></In>
    <Line delay={1} dur={1.8} w={4} d="M90,320 Q150,316 209,255 Q300,345 391,255 Q474,340 538,184 L538,104" /><Pt x={90} y={322} r={8} delay={1} /><Pt x={209} y={255} r={9} delay={1.4} /><Pt x={391} y={255} r={9} delay={1.9} /><Pt x={538} y={184} r={9} delay={2.4} />
    <In delay={1.4}><Tee x={538} y={72} s={0.62} fill={C.dark} mark={C.leaf} /></In>
  </Svg>
)
export const HeadTeam = () => (
  <Svg vb="0 0 600 470" now>
    <circle cx="300" cy="226" r="196" fill="#fff" opacity=".6" /><Ground w={600} />
    {[[70, 'scarf', C.moss, '#B67A54', C.leaf], [186, 'short', C.cream, '#8F5A3B', 0], [300, 'long', C.dark, '#C48A62', 0], [414, 'short', C.leaf, '#A86D48', 0], [530, 'scarf', C.cream, '#B67A54', C.dark]].map(([x, st, t, sk, v], i) => <In key={x} delay={0.15 * i}><Person x={x} y={308} s={1.18} style={st} top={t} skin={sk} veil={v || C.leaf} delay={i * 0.8} pants={i % 2 ? C.dark : C.ink} r={i === 2 ? waveArm : undefined} /></In>)}
    <Thread delay={0.9} w={4} r={9} pts={[[70, 118], [186, 88], [300, 58], [414, 88], [530, 118]]} />
  </Svg>
)
export const HeadProjects = () => (
  <Svg vb="0 0 600 470" now>
    <circle cx="300" cy="226" r="196" fill="#fff" opacity=".6" /><Ground w={600} />
    <In><path d="M40,428 V250 l54,-34 v34 l54,-34 v34 l54,-34 V428Z" fill={C.dark} className="lift" />{[0, 1, 2].map((i) => <g key={i}><rect x={58 + i * 48} y="282" width="32" height="34" rx="5" fill={C.leaf} opacity=".85" /><rect x={58 + i * 48} y="338" width="32" height="34" rx="5" fill={C.pale} /></g>)}</In>
    <In delay={0.3}><rect x="412" y="262" width="164" height="166" rx="10" fill="#fff" className="lift" /><rect x="428" y="312" width="86" height="94" rx="7" fill={C.pale} /><rect x="526" y="312" width="38" height="116" rx="6" fill={C.moss} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${402 + i * 30.6},246 h30.6 v30 a15.3,14 0 0 1 -30.6,0Z`} fill={i % 2 ? C.cream : C.moss} />)}<Tee x={471} y={356} s={0.5} fill={C.dark} mark={C.leaf} /></In>
    <g className="drive"><Truck x={222} y={416} s={1.05} /></g>
    <Thread delay={0.8} w={4} r={9} pts={[[94, 196], [176, 110], [262, 150], [346, 74], [430, 130], [492, 222]]} />
    {[[176, 110, C.moss], [346, 74, C.leaf]].map(([x, y, c], i) => <In key={x} delay={1.3 + i * 0.2}><Cone x={x} y={y - 48} s={0.5} c={c} /></In>)}
  </Svg>
)
export const HeadEnvironment = () => (
  <Svg vb="0 0 600 470" now>
    <circle cx="300" cy="226" r="196" fill="#fff" opacity=".6" /><Ground w={600} />
    <In y={-10}><circle cx="496" cy="86" r="38" fill={C.leaf} opacity=".6" /></In>
    <In><rect x="130" y="230" width="340" height="198" rx="10" fill="#fff" className="lift" /><rect x="116" y="214" width="368" height="22" rx="11" fill={C.dark} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={154 + (i % 6) * 50} y={262 + Math.floor(i / 6) * 60} width="36" height="38" rx="6" fill={C.pale} />)}</In>
    {[146, 182, 218, 254].map((x, i) => <In key={x} delay={0.3 + i * 0.1} y={14}><path d={`M${x},214 v-18 M${x},202 q-20,-3 -18,-27 q20,3 18,27 M${x},202 q20,-3 18,-29 q-20,4 -18,29`} fill={i % 2 ? C.moss : C.leaf} stroke={C.moss} strokeWidth="2" /></In>)}
    {[296, 360, 424].map((x, i) => <In key={x} delay={0.6 + i * 0.1} y={14}><path d={`M${x},206 l18,-40 h44 l-18,40Z`} fill={C.dark} /><path d={`M${x + 9},186 h44 M${x + 40},166 l-18,40`} stroke={C.leaf} strokeWidth="2" /></In>)}
    <Thread delay={0.9} w={4} r={9} pts={[[300, 60], [116, 150], [64, 310], [96, 420]]} /><Thread delay={1.4} w={4} r={9} pts={[[504, 420], [540, 310], [508, 190]]} />
    {[[232, 92], [262, 116], [200, 128]].map(([x, y], i) => <In key={x} delay={1 + i * 0.12} y={-14}><path d={`M${x},${y - 16} q15,20 0,32 q-15,-12 0,-32Z`} fill={C.moss} /></In>)}
    <Person x={300} y={362} s={0.72} style="scarf" veil={C.moss} top={C.leaf} r={waveArm} />
  </Svg>
)
export const HeadVision = () => (
  <Svg vb="0 0 600 470" now>
    <circle cx="300" cy="226" r="196" fill="#fff" opacity=".6" /><Ground w={600} />
    {[[40, 330, C.pale], [170, 274, C.leaf], [300, 214, C.moss], [430, 150, C.dark]].map(([x, y, c], i) => <Bar key={x} up x={x} y={y} w={116} h={428 - y} fill={c} delay={0.15 * i} rx={14} />)}
    <Thread delay={0.7} w={4} r={9} pts={[[139, 170], [228, 236], [358, 178], [488, 114]]} />
    <In delay={1.2}><path d="M488,110 V32" stroke={C.ink} strokeWidth="5" strokeLinecap="round" /><path d="M490,34 h74 l-16,20 l16,20 h-74Z" fill={C.dark} /><T x={496} y={61} s={21} fill="#fff">2030</T></In>
    <In delay={0.8}><Person x={98} y={245} s={0.9} style="long" top={C.cream} skin="#B67A54" pants={C.dark} r={waveArm} /></In>
  </Svg>
)
export const HeadCareer = () => (
  <Svg vb="0 0 600 470" now>
    <circle cx="300" cy="226" r="196" fill="#fff" opacity=".6" /><Ground w={600} />
    <In delay={0.15}><Person x={140} y={300} s={1.5} style="scarf" veil={C.leaf} top={C.dark} legs={false} r={[[23, -36], [48, -10], [66, -18]]} /></In>
    <In delay={0.3}><Person x={462} y={300} s={1.5} top={C.moss} skin="#9A6341" legs={false} delay={1.5} l={[[-23, -36], [-48, -8], [-58, -16]]} /></In>
    <In delay={0.1}><rect x="40" y="318" width="520" height="24" rx="12" fill={C.ink} /><path d="M92,340 V430 M508,340 V430" stroke={C.ink} strokeWidth="14" strokeLinecap="round" /></In>
    <In delay={0.6}><Panel x={236} y={186} w={128} h={132} r={10} /><circle cx="266" cy="216" r="15" fill={C.leaf} /><rect x="290" y="206" width="56" height="8" rx="4" fill={C.dark} /><rect x="290" y="222" width="38" height="6" rx="3" fill={C.line} />{[250, 268, 286].map((y, i) => <rect key={y} x="252" y={y} width={[94, 80, 60][i]} height="7" rx="3.5" fill={C.pale} />)}</In>
    <Thread delay={1} w={4} r={9} pts={[[140, 116], [232, 58], [300, 96], [372, 58], [462, 116]]} />
  </Svg>
)
