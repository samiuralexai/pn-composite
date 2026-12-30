import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Card, H, Icon, PageHead, Tags } from '../components.jsx'
import { Care, Garments, Green, HeadAbout, Machine, Product, Retail, Scene } from '../art/scenes.jsx'
import { Film } from '../art/film.jsx'
import { goalArt } from '../art/goals.jsx'
import { Link } from 'react-router-dom'
import { brands, capabilities, goals, PROFILE_PDF } from '../data.js'

const looks = [[Machine, 'white', 'Every roll checked', 'machine', 'See our textile business'], [Product, 'pale', 'Checked before packing', 'check', 'See our garments business'], [Care, 'dark', 'People first', 'shield', 'Meet the team'], [Green, 'white', 'Rain, reused', 'leaf', 'See our environment work']]

const chapters = goals.map(([t, d], k) => [t, d, goalArt[k]])

/* Cards pile up as you scroll; each one settles back when the next arrives. */
function StackCard({ k, item: [name, text, , to] }) {
  const [art, tone, label, icon, action] = looks[k], ref = useRef(), still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 98px', 'end 98px'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, k < 3 ? 0.93 : 1])
  return (
    <div className="stack-slot" ref={ref} style={{ '--k': k }}>
      <motion.article className={`card ${tone} stack-card`} style={still ? undefined : { scale }}>
        <div className="card-body"><Icon name={icon} /><div><h3>{name}</h3><p>{text}</p><Link className="more" to={to}>{action}</Link></div></div>
        <Scene art={art} label={label} />
      </motion.article>
    </div>
  )
}

export default function About() {
  return (
    <>
      <PageHead title="Three generations of knitwear" art={HeadAbout}>One of Bangladesh’s leading fully integrated knit apparel manufacturers.</PageHead>
      <section className="wrap block split">
        <H>From humble beginnings to a modern composite industry</H>
        <div className="prose">
          <p>We began in 2004 to build more than garments: a manufacturing partner known for reliability, discipline and respect for quality. Our operations now cover knitting, dyeing, printing, embroidery, washing, cutting, sewing and finishing, for fashion, activewear and corporate markets around the world.</p>
          <p>We feel a strong responsibility toward our employees, our clients and the environment. Energy-efficient systems, eco-friendly processes and compliance with global standards make us a trusted, sustainable manufacturing partner.</p>
          <p>Our third generation brings strategic expansion, technological advancement and a stronger commitment to sustainability.</p>
          <a className="btn btn-green" href={PROFILE_PDF} target="_blank" rel="noreferrer">Open the company profile (PDF)</a>
        </div>
      </section>
      <section className="wrap bento">
        <Card span="s7" tone="dark" art={<Scene art={Garments} label="Made in-house" />} icon="target" title="Mission" text="To produce premium-quality, innovative and sustainable ready-made garments that enhance customer experiences, empower our employees and contribute positively to the global apparel industry." />
        <Card span="s5" tone="pale" i={1} art={<Scene art={Retail} label="On shelves worldwide" />} icon="flag" title="Vision" text="To become a globally recognised apparel manufacturer delivering world-class products driven by integrity, sustainability and innovation." />
      </section>
      <section className="wrap block">
        <div className="section-head"><H>What we can do for you</H><p>Every process is managed in-house, from fabric development to finished garments, so you get quality, consistency and speed.</p></div>
        <div className="stack">
          {capabilities.map((c, k) => <StackCard key={c[0]} k={k} item={c} />)}
        </div>
      </section>
      <section className="deep"><div className="wrap block"><div className="section-head"><H>What we work toward</H><p>Six goals guide how we design, make and deliver.</p></div><Film chapters={chapters} chip="Illustrated" name="goals" flip minSide="33rem" /></div></section>
      <section className="brands light"><div className="wrap"><H>Working with the best</H></div><Tags items={brands} /></section>
    </>
  )
}
