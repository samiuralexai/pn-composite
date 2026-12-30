import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Drift, Gallery, H, Icon, Logos, PageHead, Photo, Rise, ScrollThread } from '../components.jsx'
import { Campus, HeadTeam, Scene } from '../art/scenes.jsx'
import { benefits, csr, partners, training, upcoming } from '../data.js'

const care = [
  ['heart', 'We share the evening meal together during Ramadan.'],
  ['leaf', 'People of every race and religion work side by side here.'],
  ['flag', 'Separate prayer rooms for men and women, plus a temple and rooms for other beliefs.'],
  ['shield', 'Compulsory cover for our workers. We were the first in Bangladesh to introduce it.'],
  ['heart', '16 weeks of paid maternity leave.'],
  ['check', 'A balanced diet for entry and mid-level management employees.'],
  ['drop', 'We run and record a complete fire drill every 15 days.'],
  ['target', 'A gym with contemporary equipment, open to the whole PN team.'],
]
const benefitIcons = [['target', 'heart', 'flag', 'leaf', 'check'], ['leaf', 'heart'], ['heart', 'shield', 'check', 'target'], ['drop', 'flag', 'shield']]

export default function Team() {
  const [tab, setTab] = useState(0), still = useReducedMotion()
  return (
    <>
      <PageHead title="Not a team, but a family" art={HeadTeam}>More than 3,000 people who work, learn and celebrate together.</PageHead>
      <section className="wrap block split">
        <H>Many roles, one shared objective</H>
        <div className="prose">
          <p>Our Managing Director sets the direction. Operations managers run each day’s production, and sales managers look after our customers. Designers and fabric technologists create new fabrics, and support staff keep everything moving.</p>
          <p>We put individuals first, because teamwork brings out the best in each of them. People of every race and religion work side by side here, and we look after each other like a family.</p>
        </div>
      </section>
      <section className="block flush">
        <Gallery title="How we look after each other" intro="Nutrition, insurance, day care, fitness and faith: we support our workers’ lives as well as their work." items={csr.map(([name, id], k) => ({ name, id, icon: care[k][0], text: care[k][1] }))} />
      </section>
      <section className="deep">
        <div className="wrap block">
          <H>Pay and benefits</H>
          <div className="tabs" role="tablist" aria-label="Benefit types">
            {benefits.map(([t], k) => (
              <button key={t} role="tab" id={`tab-${k}`} aria-selected={k === tab} aria-controls="benefit-panel" tabIndex={k === tab ? 0 : -1} onClick={() => setTab(k)}
                onKeyDown={(e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = (k + d + benefits.length) % benefits.length; setTab(n); document.getElementById(`tab-${n}`).focus() } }}>
                {t}{k === tab && <motion.span layoutId="tab-line" className="tab-point" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
              </button>
            ))}
          </div>
          <motion.dl key={tab} id="benefit-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="benefits terms" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
            {benefits[tab][1].map(([t, d], k) => <motion.div key={t} initial={still ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: k * 0.1, ease: [0.22, 0.8, 0.24, 1] }}><Icon name={benefitIcons[tab][k] || 'check'} /><dt>{t}</dt><dd>{d}</dd></motion.div>)}
          </motion.dl>
        </div>
      </section>
      <section className="wrap block">
        <div className="section-head"><H>Training that lasts a career</H><p>Sessions on safety, human rights and new skills raise productivity and help our workers stay employable for the long term.</p></div>
        <div className="training">{training.map((id, i) => <Drift key={id} by={i % 2 ? 46 : -18}><Rise i={i}><Photo id={id} w={600} h={760} sizes="(max-width: 800px) 46vw, 300px" alt="Employees at a training session" /></Rise></Drift>)}</div>
        <div className="card white partners"><h3>Development partners</h3><Logos items={partners} /></div>
      </section>
      <section>
        <div className="wrap block split flush">
          <div className="stay"><H>What we are building next for our people</H><Rise className="card white"><Scene art={Campus} label="Planned" /></Rise></div>
          <ScrollThread className="next">{upcoming.map((t) => <li key={t}><div className="card white">{t}</div></li>)}</ScrollThread>
        </div>
      </section>
    </>
  )
}
