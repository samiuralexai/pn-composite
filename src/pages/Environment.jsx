import { motion } from 'framer-motion'
import { Card, H, PageHead, Pic } from '../components.jsx'
import { Green, HeadEnvironment, Scene } from '../art/scenes.jsx'
import { PathMap } from '../art/interactive.jsx'
import { waterArt } from '../art/stations.jsx'
import { energy, fire } from '../data.js'

/* Emissions in the 2026 base year against the 2030 target, drawn to scale. */
const Target = () => (
  <div className="bars" role="img" aria-label="Emissions in 2030 will be 58% of emissions in 2026">
    <div><span>2026</span><motion.i initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 1 }} transition={{ duration: 0.9, ease: [0.7, 0, 0.15, 1] }} /></div>
    <div className="to"><span>2030</span><motion.i initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 1 }} transition={{ duration: 0.9, delay: 0.5, ease: [0.7, 0, 0.15, 1] }} /></div>
  </div>
)

const water = [
  ['Rain', 'A 350,000 sq. ft rooftop system collects rain water, designed to save about 35 million litres of groundwater a year.'],
  ['Storage', 'The water is filtered and stored on site.'],
  ['Dyeing', 'It is used for dyeing, washing and other processes.'],
  ['Treatment', 'Our waste water plant uses MBBR technology and runs 24 hours a day, following local and ZDHC guidelines.'],
  ['Recovery', 'We recover 100% of condensate and generator cooling water. A zero liquid discharge system is our next step.'],
]

export default function Environment() {
  return (
    <>
      <PageHead title="Reduce, reuse and recycle" art={HeadEnvironment}>Sustainability is part of how we operate, innovate and grow.</PageHead>
      <section className="wrap block split">
        <H>Environmental care at every stage</H>
        <div className="prose">
          <p>Modern, responsible production lets us protect the environment and keep the business running well. Efficient management systems and eco-friendly buildings put workplace hygiene, resource efficiency and environmental protection first.</p>
          <p>We maintain zero discharge of hazardous liquid, in strict compliance with environmental safety standards.</p>
        </div>
      </section>
      <section className="wrap"><div className="card white target"><div><H>42% lower emissions by 2030</H><p>We are committed to cutting Scope 1 and Scope 2 greenhouse gas emissions by 42% by 2030, with 2026 as the base year.</p></div><Target /></div></section>
      <section className="deep after-card"><div className="wrap block"><div className="section-head"><H>Every drop, treated and reused</H><p>Follow the water through the factory, from the roof to recovery.</p></div><PathMap stops={water} art={waterArt} token="drop" label="Water route" /></div></section>
      <section className="wrap block">
        <div className="section-head"><H>Inside our water plants</H><p>Effluent and water treatment plants, built on heavy foundations, prevent environmental contamination.</p></div>
        <div className="bento">
          <Card span="s7" art={<Pic id="ba243e_1d500cb99cde425b91ffe6aad860f6d9~mv2.png" alt="Blue tanks at the waste water treatment plant" />} icon="drop" title="Waste water treatment" text="Running day and night, so water is clean before it leaves us." />
          <Card span="s5" tone="pale" i={1} art={<Pic id="ba243e_0184cebdc0df47c5af1c33a3822ab203~mv2.jpg" alt="Treatment pools seen from above" />} icon="leaf" title="ETP and WTP plant" text="Built to keep our projects eco-friendly." />
        </div>
      </section>
      <section className="wrap block flush">
        <div className="section-head"><H>Energy we don’t waste</H></div>
        <div className="bento">
          {energy.map(([t, d, id], k) => <Card key={t} span={['s5', 's7', 's7'][k]} tone={['white', 'pale', 'white'][k]} i={k % 2} art={<Pic id={id} />} icon={['drop', 'machine', 'target'][k]} title={t} text={d} />)}
          <Card span="s5" tone="dark" i={1} art={<Scene art={Green} label="Planted roof" />} icon="leaf" title="A greener roof" text="Potted native plants cover 60% of the factory roof, which cools the building." />
        </div>
      </section>
      <section className="deep"><div className="wrap block"><div className="section-head"><H>Fire safety</H></div><div className="bento three">{fire.map(([t, d, id], k) => <Card key={t} span="s4" tone={['glassy', 'white', 'glassy'][k]} i={k} art={<Pic id={id} />} icon="shield" title={t} text={d} />)}</div></div></section>
    </>
  )
}
