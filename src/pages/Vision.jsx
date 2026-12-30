import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Card, Facts, H, PageHead, Pic, Rise, ScrollThread } from '../components.jsx'
import { HeadVision, Logistics, Product, Scene } from '../art/scenes.jsx'
import { initiatives, projects } from '../data.js'

function Item({ title, body }) {
  const [open, setOpen] = useState(false)
  return (
    <li className="acc">
      <h4><button aria-expanded={open} onClick={() => setOpen(!open)}>{title}<motion.span aria-hidden="true" animate={{ rotate: open ? 45 : 0 }}>+</motion.span></button></h4>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}>
            {Array.isArray(body) ? <ul>{body.map((b) => <li key={b}>{b}</li>)}</ul> : <p>{body}</p>}
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export default function Vision() {
  return (
    <>
      <PageHead title="On time, with quality" art={HeadVision}>Our vision is on-time delivery with quality products.</PageHead>
      <section className="wrap block bento">
        <Card span="s5" tone="dark" art={<Scene art={Product} label="Checked before packing" />} icon="target" title="Mission" text="Customer satisfaction with commitment and trend." />
        <Card span="s7" i={1} art={<Scene art={Logistics} label="On the way" />} icon="check" title="Goal" text="Delivery on time, with quality." />
        <Card span="s7" icon="flag" title="Our main focus: P.E.T."><Facts items={[['Product', 'The best quality product'], ['Environment', 'The best working environment of the future'], ['Team', 'Working as a team to achieve goals together']]} /></Card>
        <Card span="s5" tone="pale" i={1} icon="heart" title="Values"><ul className="values">{['Integrity', 'Skills and process', 'Team building', 'Challenges', 'Passion', 'Adaptability'].map((v) => <li key={v}>{v}</li>)}</ul></Card>
      </section>
      <section className="deep">
        <div className="wrap block">
          <div className="section-head"><H>A holistic approach to sustainability</H><p>These are some of the green practices we are bringing to our projects. Open any of them for the detail.</p></div>
          <div className="initiatives">{initiatives.map(([group, items], k) => <Rise key={group} i={k % 2} className="card glassy"><h3>{group}</h3><ul>{items.map(([t, b]) => <Item key={t} title={t} body={b} />)}</ul></Rise>)}</div>
        </div>
      </section>
      <section className="wrap block">
        <div className="section-head"><H>Current and future projects</H><p>We want these to be inspiring places that ignite the passion, purpose and full potential of everyone inside them.</p></div>
        <ScrollThread className="projects" from="start 60%" to="end 60%">
          {projects.map((p, k) => (
            <Rise as="li" key={p.name}><div className={`card ${k % 2 ? 'pale' : 'white'}`}>
              <Pic id={p.photo} chip={p.status} />
              <div><h3>{p.name}</h3><p>{p.text}</p><Facts items={[['Location', p.place], ['Area', p.area], ['Investment', p.invest]]} /></div>
            </div></Rise>
          ))}
        </ScrollThread>
      </section>
    </>
  )
}
