import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { C, TEE } from './base.jsx'

const soft = [0.22, 0.8, 0.24, 1]

/* A route that plays itself when it comes into view. Each stop has a picture that wakes up
   as the traveller reaches it. On phones the view follows the traveller along the route. */
export function PathMap({ stops, art, label, token }) {
  const ref = useRef(), seen = useInView(ref, { amount: 0.3 }), still = useReducedMotion()
  const n = stops.length
  const [i, setI] = useState(0), [play, setPlay] = useState(true), [phone, setPhone] = useState(false)
  useEffect(() => { const m = matchMedia('(max-width: 760px)'); const f = () => setPhone(m.matches); f(); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }, [])
  const run = play && seen && !still
  useEffect(() => { if (!run) return; const t = setTimeout(() => setI((k) => (k + 1) % n), 3400); return () => clearTimeout(t) }, [run, i, n])
  const s = phone || n < 6 ? 1.25 : 1.02, step = phone ? 262 : 976 / (n - 1), W = phone ? 360 : 1200
  const pts = useMemo(() => stops.map((_, k) => [112 + k * step, k % 2 ? 270 : 322]), [stops, step])
  const len = useMemo(() => { const a = [0]; pts.forEach((p, k) => k && a.push(a[k - 1] + Math.hypot(p[0] - pts[k - 1][0], p[1] - pts[k - 1][1]))); return a.map((v) => v / a[n - 1]) }, [pts, n])
  const at = still ? n - 1 : i, d = 'M' + pts.map((p) => p.join(',')).join('L'), move = { duration: still ? 0 : 1.3, ease: soft }
  return (
    <div className={`path ${run ? '' : 'is-paused'} ${seen ? '' : 'asleep'}`} ref={ref}>
      <svg key={phone} viewBox={`0 0 ${W} 392`} role="img" aria-label={`${label}: ${stops.map((s) => s[0]).join(', ')}`}>
        <motion.g initial={false} animate={{ x: phone ? 180 - pts[i][0] : 0 }} transition={move}>
          <path d={d} fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="5" strokeLinejoin="round" />
          <motion.path d={d} fill="none" stroke={C.leaf} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: len[at] }} transition={move} />
          {pts.map(([x, y], k) => { const Art = art[k], on = k <= at, here = k === i; return (
            <g key={k} onClick={() => { setI(k); setPlay(false) }} style={{ cursor: 'pointer' }}>
              <g transform={`translate(${x} ${y - 36 - 75 * s}) scale(${s})`}>
                <motion.g initial={false} animate={{ scale: here && !still ? 1.06 : 0.96, y: here && !still ? -4 : 0 }} transition={{ type: 'spring', stiffness: 90, damping: 15, delay: here ? 0.5 : 0 }}>
                  <rect x="-88" y="-75" width="176" height="150" rx="20" fill="#fff" fillOpacity=".1" stroke="#fff" strokeOpacity=".22" />
                  <motion.rect x="-88" y="-75" width="176" height="150" rx="20" fill="#dcebde" initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.8, delay: here ? 0.5 : 0 }} />
                  <motion.g initial={false} animate={{ opacity: on ? 1 : 0.4 }} transition={{ duration: 0.8, delay: here ? 0.5 : 0 }} className={here ? 'awake' : 'asleep'}><Art /></motion.g>
                </motion.g>
              </g>
              <circle cx={x} cy={y} r="30" fill="transparent" />
              <motion.circle cx={x} cy={y} r="12" initial={false} animate={{ fill: on ? C.pt : '#2C6B45', stroke: on ? '#ffffff' : '#7FA88C' }} strokeWidth="4" transition={{ duration: 0.6, delay: here ? 0.6 : 0 }} />
              <text x={x} y={y + 52} textAnchor="middle" fontSize="25" fontWeight="500" fill="#fff">{stops[k][0]}</text>
            </g>
          ) })}
          {!still && <motion.g initial={false} animate={{ x: pts[i][0], y: pts[i][1] }} transition={move}><circle r="17" fill={C.pt} className="pulse" /><circle r="19" fill="#fff" />{token === 'drop' ? <path d="M0,-12 q15,18 0,24 q-15,-6 0,-24Z" fill={C.moss} /> : <path d={TEE} transform="translate(0 -1) scale(.19)" fill={C.dark} />}</motion.g>}
        </motion.g>
      </svg>
      <div className="path-foot">
        <div className="path-copy" aria-live="off">
          <AnimatePresence mode="wait" initial={false}><motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}><h3>{stops[i][0]}</h3><p>{stops[i][1]}</p></motion.div></AnimatePresence>
        </div>
        <div className="path-buttons">
          <button className="btn btn-line" onClick={() => { setPlay(false); setI((i + 1) % n) }}>Next stop</button>
          {!still && <button className="btn btn-line" onClick={() => setPlay(!play)}>{play ? 'Pause' : 'Play'}</button>}
        </div>
      </div>
    </div>
  )
}

/* Drag to compare the drawing a buyer approves with the garment that ships. */
export function Compare() {
  const [v, setV] = useState(50)
  const dims = [[-42, 74, 42, 74, 'Chest', -26, 86], [58, -44, 58, 62, 'Length', 78, 13]]
  return (
    <div className="compare" style={{ '--v': `${v}%` }}>
      <svg viewBox="-150 -78 300 180" preserveAspectRatio="xMidYMid slice" className="done" aria-hidden="true">
        <defs><pattern id="leafprint" width="26" height="30" patternUnits="userSpaceOnUse"><path d="M4,14 Q5,3 16,3 Q15,14 4,14Z" fill={C.leaf} /><path d="M17,28 Q17,20 25,19 Q25,28 17,28Z" fill={C.moss} /></pattern></defs>
        <ellipse cx="0" cy="74" rx="62" ry="5" fill={C.ink} opacity=".12" />
        <path d={TEE} fill={C.dark} /><path d={TEE} fill="url(#leafprint)" opacity=".9" />
        <path d="M-20,-44 Q0,-26 20,-44" fill="none" stroke={C.cream} strokeWidth="5" /><path d="M-42,56 H42 M-70,-1 L-52,13 M70,-1 L52,13" stroke={C.cream} strokeWidth="2.4" fill="none" />
        <path d="M-42,6 V-10 Q-42,-24 -46,-34 M42,6 V-10 Q42,-24 46,-34" stroke="#000" strokeOpacity=".28" strokeWidth="1.6" fill="none" />
      </svg>
      <svg viewBox="-150 -78 300 180" preserveAspectRatio="xMidYMid slice" className="plan" aria-hidden="true">
        <defs><pattern id="gridp" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10,0 H0 V10" fill="none" stroke="#fff" strokeOpacity=".09" strokeWidth=".5" /></pattern></defs>
        <rect x="-400" y="-200" width="800" height="500" fill={C.dark} /><rect x="-400" y="-200" width="800" height="500" fill="url(#gridp)" />
        <path d={TEE} fill="none" stroke="#fff" strokeWidth="1.3" /><path d="M-20,-44 Q0,-20 20,-44 M-42,56 H42 M-70,-1 L-52,13 M70,-1 L52,13" stroke="#fff" strokeWidth=".8" strokeDasharray="2.5 2" fill="none" />
        {dims.map(([a, b, c, d, t, x, y]) => <g key={t}><path d={`M${a},${b} L${c},${d}`} stroke={C.leaf} strokeWidth=".9" /><circle cx={a} cy={b} r="2.6" fill={C.pt} /><circle cx={c} cy={d} r="2.6" fill={C.pt} /><text x={x} y={y} fontSize="8" fill="#fff" textAnchor="middle">{t}</text></g>)}
        {[[-20, -44], [20, -44], [-74, -4], [74, -4], [-54, 16], [54, 16], [-42, 62], [42, 62]].map(([x, y]) => <circle key={x + ' ' + y} cx={x} cy={y} r="2.6" fill={C.pt} />)}
      </svg>
      <span className="compare-line" aria-hidden="true"><i /></span>
      <input type="range" min="0" max="100" value={v} onChange={(e) => setV(+e.target.value)} aria-label="Compare the technical drawing with the finished T-shirt" aria-valuetext={`${v}% drawing`} />
    </div>
  )
}
