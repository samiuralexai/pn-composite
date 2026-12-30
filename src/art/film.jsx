import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Speed, Svg } from './base.jsx'

/* A short film told in chapters: [title, text, drawing]. It plays itself while it is on screen;
   the thread between two chapters fills up as the current one runs. */
export function Film({ chapters, chip, name, flip, time = 6, speed = 1, minSide }) {
  const ref = useRef(), seen = useInView(ref, { amount: 0.3 }), still = useReducedMotion()
  const [i, setI] = useState(0), [play, setPlay] = useState(true)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1])
  const run = play && seen && !still
  const next = () => setI((k) => (k + 1) % chapters.length)
  useEffect(() => { if (!run) return; const t = setTimeout(next, time * 1000); return () => clearTimeout(t) }, [run, i])
  const Art = chapters[i][2]
  return (
    <div className={`story ${flip ? 'flip' : ''} ${run ? '' : 'is-paused'}`} ref={ref} style={{ '--time': `${time}s` }}>
      <motion.div className="story-stage" style={still ? undefined : { scale }}>
        <AnimatePresence initial={false}>
          <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 / speed }}><Speed.Provider value={speed}><Svg vb="0 0 960 540" now><Art /></Svg></Speed.Provider></motion.div>
        </AnimatePresence>
        <span className="chip"><i />{chip}</span>
      </motion.div>
      <div className="story-side" style={{ '--min': minSide }}>
        <ol>
          {chapters.map(([t, d], k) => (
            <li key={t} className={k === i ? 'on' : k < i ? 'past' : ''}>
              <button onClick={() => { setI(k); setPlay(false) }} aria-pressed={k === i}>{t}</button>
              <motion.div initial={false} animate={{ height: k === i ? 'auto' : 0, opacity: k === i ? 1 : 0 }} transition={{ duration: 0.7 / speed, ease: [0.22, 0.8, 0.24, 1] }} aria-hidden={k !== i}><p>{d}</p></motion.div>
            </li>
          ))}
        </ol>
        {!still && <button className="btn btn-line" onClick={() => setPlay(!play)}>{play ? 'Pause' : 'Play'} the {name}</button>}
      </div>
    </div>
  )
}
