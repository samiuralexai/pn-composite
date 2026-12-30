import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { Card, Cloth, Count, H, Icon, Rise, small, Tags } from '../components.jsx'
import { Accessories, Garments, Logistics, Retail, Scene, Spinning, Textile } from '../art/scenes.jsx'
import { Story } from '../art/story.jsx'
import { Compare } from '../art/interactive.jsx'
import { brands, certifications, fit, LEED, members, steps, ventures } from '../data.js'

const Points = lazy(() => import('../hero/Points.jsx'))
const shapes = ['Spinning', 'Textile', 'Garments', 'Accessories', 'Logistics', 'Retail']

function Hero() {
  const still = !!useReducedMotion()
  const [ready, setReady] = useState(false)
  const [on, setOn] = useState(0)
  const [play, setPlay] = useState(true)
  useEffect(() => { const t = setTimeout(() => setReady(true), 700); return () => clearTimeout(t) }, []) // the words come first, then 3D loads
  useEffect(() => { if (!ready || !play || still) return; const t = setTimeout(() => setOn((k) => (k + 1) % 6), 2000); return () => clearTimeout(t) }, [ready, play, still, on])
  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <H as="h1" now>Crafting fashion, empowering lives</H>
        <Rise as="p" i={4} className="lead">A 100% export-oriented, vertically integrated garment and textile maker from Bangladesh.</Rise>
        <Rise i={5} className="actions"><a className="btn btn-green" href="#process">See how we make it</a><a className="btn btn-pale" href="#contact">Contact our team</a></Rise>
      </div>
      <div className="hero-art">
        {ready && <Suspense fallback={null}><motion.div className="points-in" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}><Points shape={on} still={still} /></motion.div></Suspense>}
        <div className="hero-nav" role="group" aria-label="Choose a business">
          {shapes.map((s, k) => <button key={s} aria-pressed={k === on} onClick={() => { setOn(k); setPlay(false) }}><i />{s}</button>)}
          {!still && <button className="hero-pause" onClick={() => setPlay(!play)}>{play ? 'Pause' : 'Play'}</button>}
        </div>
      </div>
    </section>
  )
}

const facts = [['3,000+', 'people'], ['15+', 'countries'], ['20+', 'years of experience'], ['USD 100 million+', 'annual turnover']]
const Numbers = () => <section className="wrap"><ul className="numbers">{facts.map(([n, t], i) => <Rise as="li" i={i} key={t}><b><Count>{n}</Count></b>{t}</Rise>)}</ul></section>

const cards = [
  ['garments', Garments, 'white', 's7', 'Every stage in view'], ['textile', Textile, 'pale', 's5', 'Matched in our lab'],
  ['spinning', Spinning, 'dark', 's5', 'Melange and fashion yarn'], ['logistics', Logistics, 'white', 's7', '100+ trucks'],
  ['accessories', Accessories, 'pale', 's7', 'Thread, tape and elastic'], ['retail', Retail, 'white', 's5', 'Ready for the shop floor'],
]
const Services = () => (
  <section className="wrap block">
    <div className="section-head"><H>Six businesses, one supply chain</H><p>Because every critical process is in-house, we control quality and timing at each stage of your order.</p></div>
    <div className="bento">
      {cards.map(([id, art, tone, span, label], k) => { const v = ventures.find((x) => x.id === id); return <Card key={id} i={k % 2} tone={tone} span={span} art={<Scene art={art} label={label} />} icon={id} title={v.name} text={v.short} to={`/projects#${id}`} action={`See ${v.name.toLowerCase()}`} /> })}
    </div>
  </section>
)

/* The company's eight in-house processes, played out on one piece of cloth as you scroll. */
function Process() {
  const ref = useRef()
  const [i, setI] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => setI(Math.min(7, Math.max(0, Math.floor(v * 8)))))
  const go = (k) => {
    const top = ref.current.getBoundingClientRect().top + window.scrollY
    const run = ref.current.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + (run * (k + 0.8)) / 8, behavior: 'smooth' })
  }
  const m = small()
  const [name, text, fact] = steps[i]
  return (
    <section className="process" id="process" ref={ref}>
      <div className="process-stage">
        <Cloth progress={scrollYProgress} cols={m ? 46 : 48} rows={50} className="process-cloth" />
        <div className="process-copy">
          <H>From yarn to garment under one roof</H>
          <div className="process-step" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
                <h3>{name}</h3>
                <p>{text}</p>
                <p className="process-fact">{fact}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <ol className="process-nav">
            {steps.map(([n], k) => (
              <li key={n}><button onClick={() => go(k)} aria-current={k === i ? 'step' : undefined} className={k <= i ? 'done' : ''} aria-label={`Step ${k + 1}: ${n}`}><span>{n}</span></button></li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}


const marks = ['leaf', 'drop', 'heart', 'check']
const Certs = () => (
  <section className="wrap block">
    <div className="section-head"><H>Certifications and standards</H></div>
    <div className="bento">
      <Rise className="card dark s5 leed-card">
        <div className="leed"><img src={fit(LEED, 300, 191)} alt="" loading="lazy" /></div>
        <div className="card-body"><Icon name="flag" /><div><h3>LEED Platinum</h3><p>The highest rating in the U.S. Green Building Council’s LEED programme.</p></div></div>
      </Rise>
      {[0, 1, 3, 2].map((n, k) => { const g = certifications[n]; return <Card key={g.title} tone={['white', 'white', 'pale', 'white'][k]} span={['s7', 's8', 's4', 's12'][k]} i={k % 2} icon={marks[n]} title={g.title} text={g.text}><MarkList items={g.items} /></Card> })}
    </div>
    <div className="members"><h3>Member of</h3><MarkList items={members} /></div>
  </section>
)
const MarkList = ({ items }) => <ul className="marks">{items.map(([name, id]) => <li key={id}><span><img src={fit(id, 300, 191)} alt="" loading="lazy" /></span>{name}</li>)}</ul>

export default function Home() {
  return (
    <>
      <Hero />
      <Numbers />
      <Services />
      <section className="deep"><div className="wrap block"><div className="section-head"><H>One call instead of three suppliers</H><p>How an order feels when yarn, fabric, garments and shipping belong to one group.</p></div><Story /></div></section>
      <Process />
      <section className="wrap block">
        <div className="split mid"><div><H>From your drawing to the finished garment</H><p className="after">Send a sketch or a full technical drawing. Our design house prepares the artwork, our lab matches the colour, and cutting works from the same measurements.</p><p className="after">Drag the handle to compare the two.</p></div><Rise className="compare-wrap"><Compare /><span className="chip"><i />Example design</span></Rise></div>
      </section>
      <section className="deep brands"><div className="wrap"><H>Brands we make for</H></div><Tags items={brands} /></section>
      <Certs />
    </>
  )
}
