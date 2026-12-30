import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { animate, AnimatePresence, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Hello, Landscape } from './art/footer.jsx'
import { company, fit, img, photoSet, LOGO_SRC, nav, social } from './data.js'

const Knit = lazy(() => import('./knit/Knit.jsx'))
export const Cloth = (props) => <Suspense fallback={<div className={`knit ${props.className || ''}`} />}><Knit {...props} /></Suspense>
export const small = () => typeof window !== 'undefined' && window.matchMedia('(max-width: 800px)').matches
const soft = [0.22, 0.8, 0.24, 1]

/* A heading that arrives word by word. */
export function H({ as = 'h2', children, now, ...rest }) {
  const Tag = motion[as], still = useReducedMotion()
  const on = now ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, amount: 0.5 } }
  return (
    <Tag initial={still ? 'show' : 'hide'} {...on} transition={{ staggerChildren: 0.07 }} {...rest}>
      {children.split(' ').map((w, i) => <span key={i}>{i > 0 && ' '}<motion.span className="word" variants={{ hide: { opacity: 0, y: '0.45em' }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: soft } } }}>{w}</motion.span></span>)}
    </Tag>
  )
}

/* Rises gently into place, one after another. */
export function Rise({ as = 'div', i = 0, children, ...rest }) {
  const Tag = motion[as], still = useReducedMotion()
  return <Tag initial={still ? false : { opacity: 0, y: 44 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 1, delay: i * 0.12, ease: soft }} {...rest}>{children}</Tag>
}

const paths = {
  spinning: 'M9 4h6l4 15H5L9 4Zm-1.6 6 9 3M6.4 14l10.4 3', textile: 'M4 7c3-2 5 2 8 0s5 2 8 0v10c-3 2-5-2-8 0s-5-2-8 0V7Zm0 5c3-2 5 2 8 0s5 2 8 0', garments: 'M9 4 4 7l2 5 2-1v9h8v-9l2 1 2-5-5-3c-1 2-5 2-6 0Z',
  accessories: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-2.5 6.5v.01m5 0v.01m-5 4.98v.01m5 0v.01', logistics: 'M3 6h11v11H3V6Zm11 4h4l3 3v4h-7v-7ZM7 17v.01M17.5 17v.01M5 20h4m7 0h4', retail: 'M4 10v10h16V10M3 10l2-6h14l2 6H3Zm6 10v-6h6v6',
  office: 'M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3', factory: 'M3 21V10l6 4v-4l6 4V4h5v17H3Zm4-3h2m3 0h2', phone: 'M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3c0 2-1 3-3 3C10 21 3 14 3 6c0-2 1-3 3-3Z',
  machine: 'M6 4v16M18 4v16M4 8h16M9 12h6v5H9v-5Z', check: 'M5 4h14v16H5V4Zm4 8 2 2 4-4.5', shield: 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Zm-3 9 2 2 4-4', leaf: 'M5 19C4 9 10 4 20 4c0 10-5 16-15 15Zm0 0c3-5 6-8 10-10',
  target: 'M4 18l5-6 4 3 7-9M15 6h5v5', flag: 'M6 21V4h12l-3 4 3 4H6', heart: 'M12 20C5 15 3 12 3 8.5 3 4.5 9 3.5 12 8c3-4.5 9-3.5 9 .5 0 3.5-2 6.5-9 11.5Z', drop: 'M12 3c5 6 7 9 7 12a7 7 0 0 1-14 0c0-3 2-6 7-12Z',
}
export const Icon = ({ name }) => <span className="icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg></span>

/* The site's card: picture, icon, title, a sentence or two. */
export function Card({ tone = 'white', span = '', art, icon, title, text, to, action, i = 0, children, as = 'article', ...rest }) {
  return (
    <Rise as={as} i={i} className={`card ${tone} ${span}`} {...rest}>
      {art}
      <div className="card-body">
        {icon && <Icon name={icon} />}
        <div><h3>{title}</h3>{text && <p>{text}</p>}{children}{to && <Link className="more" to={to}>{action}</Link>}</div>
      </div>
    </Rise>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [glass, setGlass] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => { const on = () => setGlass(window.scrollY > 24); on(); window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on) }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', esc) }
  }, [open])
  return (
    <>
      {/* The supplied logo has white lettering; on light pages this turns only the white parts dark green. */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true"><filter id="logo-dark" colorInterpolationFilters="sRGB"><feColorMatrix values="1.15 0 -1.09 0 0  0 1.1 -.88 0 0  0 0 .16 0 0  0 0 0 1 0" /></filter></svg>
      <header className={`site-header ${glass ? 'glass' : ''} ${open ? 'is-open' : ''}`}>
        <div className="wrap">
          <Link to="/" className="logo" aria-label="P.N. Composite Ltd. home"><img src={LOGO_SRC} alt="P.N. Composite Ltd." width="230" height="41" /></Link>
          <nav className="nav-wide" aria-label="Main">
            {nav.slice(1).map(([to, label]) => <NavLink key={to} to={to}>{({ isActive }) => <>{label}{isActive && <motion.i layoutId="nav-point" transition={{ type: 'spring', stiffness: 110, damping: 20 }} />}</>}</NavLink>)}
          </nav>
          <button className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        </div>
        <Progress />
      </header>
      <AnimatePresence>
        {open && <motion.nav id="menu" className="menu" aria-label="Main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>{nav.map(([to, label]) => <NavLink key={to} to={to} end onClick={() => setOpen(false)}>{label}</NavLink>)}</motion.nav>}
      </AnimatePresence>
    </>
  )
}

export function PageHead({ title, children, art: Art }) {
  return (
    <section className="page-head wrap">
      <div><H as="h1" now>{title}</H><Rise as="p" i={3} className="lead">{children}</Rise></div>
      <div className="head-art"><Art /></div>
    </section>
  )
}

/* Photos that open one after another by themselves. Press any of them to open it and stop the tour. */
export function Gallery({ title, intro, items }) {
  const ref = useRef(), seen = useInView(ref, { amount: 0.35 }), still = useReducedMotion()
  const [i, setI] = useState(0), [play, setPlay] = useState(true)
  const run = play && seen && !still
  useEffect(() => { if (!run) return; const t = setTimeout(() => setI((k) => (k + 1) % items.length), 4200); return () => clearTimeout(t) }, [run, i])
  return (
    <div className="wrap" ref={ref}>
      <div className="strip-head">
        <div><H>{title}</H><p>{intro}</p></div>
        <div className="strip-nav">{!still && <button className="btn btn-pale" onClick={() => setPlay(!play)}>{play ? 'Pause' : 'Play'}</button>}<button className="btn btn-pale" onClick={() => { setPlay(false); setI((i + 1) % items.length) }}>Next photo</button></div>
      </div>
      <ul className={`gallery ${run ? '' : 'is-paused'}`}>
        {items.map(({ name, text, id, icon }, k) => (
          <Rise as="li" i={k * 0.6} key={id} className={k === i ? 'open' : ''}>
            <button onClick={() => { setI(k); setPlay(false) }} aria-expanded={k === i} aria-label={name}><img src={img(id, 780, 560)} srcSet={photoSet(id, 780, 560)} sizes="(max-width: 800px) 640px, 660px" alt="" loading="lazy" decoding="async" /><span className="gallery-name" aria-hidden="true">{name}</span></button>
            <div className="gallery-copy" aria-hidden={k !== i}><Icon name={icon} /><div><h3>{name}</h3><p>{text}</p></div></div>
          </Rise>
        ))}
      </ul>
      <div className="gallery-line" aria-hidden="true"><motion.i initial={false} animate={{ scaleX: i / (items.length - 1) }} transition={{ duration: 1, ease: soft }} />{items.map(({ id }, k) => <b key={id} className={k <= i ? 'on' : ''} />)}</div>
    </div>
  )
}

/* A thread that is drawn as you scroll past it; each point lights up when the thread arrives. */
export function ScrollThread({ className = '', children, from = 'start 75%', to = 'end 55%' }) {
  const ref = useRef(), still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: [from, to] })
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  // Positions are measured once and on resize, never while scrolling.
  const marks = useRef([])
  const light = (v) => marks.current.forEach((m) => { const on = still || v >= m.at; if (on !== m.on) { m.on = on; m.li.classList.toggle('lit', on) } })
  useMotionValueEvent(line, 'change', light)
  useEffect(() => {
    const read = () => { if (!ref.current) return; const h = ref.current.offsetHeight; marks.current = [...ref.current.children].filter((e) => e.tagName === 'LI').map((li) => ({ li, at: (li.offsetTop - 4) / h })); light(line.get()) }
    const ro = new ResizeObserver(read); ro.observe(ref.current); read()
    return () => ro.disconnect()
  }, [])
  return <ol ref={ref} className={`scroll-thread ${className}`}><motion.i className="scroll-line" style={{ scaleY: still ? 1 : line }} aria-hidden="true" />{children}</ol>
}

/* Moves a little slower than the page, for depth. */
export function Drift({ by = 40, className, children }) {
  const ref = useRef(), still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [by, -by])
  return <div ref={ref} className={className}><motion.div style={still ? undefined : { y }}>{children}</motion.div></div>
}

/* A photo in a card's inset frame; the picture slides inside the frame as you scroll. */
export function Pic({ id, alt = '', chip }) {
  const ref = useRef(), still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])
  return <div className="scene-box photo" ref={ref}><motion.img style={still ? undefined : { y, scale: 1.16 }} src={img(id, 800, 544)} srcSet={photoSet(id, 800, 544)} sizes="(max-width: 800px) 92vw, 600px" alt={alt} loading="lazy" decoding="async" />{chip && <span className="chip"><i />{chip}</span>}</div>
}

/* The page's own thread: it runs along the header as you read. */
function Progress() {
  const { scrollYProgress } = useScroll()
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 28 }), at = useTransform(x, (v) => `${(v - 1) * 100}%`)
  return <span className="progress" aria-hidden="true"><motion.i style={{ scaleX: x }} /><motion.span style={{ x: at }}><b /></motion.span></span>
}

/* Counts up to a figure the first time it is seen. */
export function Count({ children }) {
  const ref = useRef(), seen = useInView(ref, { once: true, amount: 1 }), still = useReducedMotion()
  const [, pre, num, post] = children.match(/^(\D*)([\d,]+)(.*)$/), end = +num.replace(/,/g, '')
  const [v, setV] = useState(0)
  useEffect(() => { if (!seen) return; const a = animate(0, end, { duration: still ? 0 : 1.6, ease: soft, onUpdate: (x) => setV(Math.round(x)) }); return () => a.stop() }, [seen])
  return <span ref={ref}><span aria-hidden="true">{pre}{(still ? end : v).toLocaleString('en-US')}{post}</span><span className="sr">{children}</span></span>
}

/* Facts as points on a thread. */
export const Facts = ({ items }) => <dl className="facts">{items.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>

export const Photo = ({ id, w = 900, h = 600, alt = '', sizes = '100vw', ...rest }) => <img src={img(id, w, h)} srcSet={photoSet(id, w, h)} sizes={sizes} width={w} height={h} alt={alt} loading="lazy" decoding="async" {...rest} />

export const Logos = ({ items }) => <ul className="logos">{items.map(([name, id]) => <li key={id}><img src={fit(id, 300, 195)} alt={name} loading="lazy" /></li>)}</ul>

/* A brand's logo on a garment hang tag. It hangs from a rail, settles when it comes
   into view, and swings when the pointer brushes past. */
function Tag({ name, id, i }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, amount: 0.4 })
  const still = useReducedMotion()
  const rotate = useMotionValue(0)
  const push = (velocity) => !still && animate(rotate, 0, { type: 'spring', velocity, stiffness: 38, damping: 2.6, mass: 1, restDelta: 0.05 })
  useEffect(() => { if (!seen) return; const t = setTimeout(() => push(60 + ((i * 37) % 50)), (i % 9) * 90); return () => clearTimeout(t) }, [seen])
  return (
    <li ref={ref}>
      <motion.div className="tag" style={{ rotate }} onPointerEnter={(e) => push(Math.max(-130, Math.min(130, (e.movementX || 4) * 14)))}>
        <span className="tag-card"><img src={fit(id, 260, 174)} alt={name} loading="lazy" draggable="false" /></span>
      </motion.div>
    </li>
  )
}
export const Tags = ({ items }) => <ul className="tags">{items.map(([name, id], i) => <Tag key={id} {...{ name, id, i }} />)}</ul>

/* A heading that says what a set of marks stands for, then each mark with its name. */
export const Marks = ({ title, text, items }) => (
  <div className="marks">
    <div><h3>{title}</h3>{text && <p>{text}</p>}</div>
    <ul>{items.map(([name, id]) => <li key={id}><span><img src={fit(id, 300, 191)} alt="" loading="lazy" /></span>{name}</li>)}</ul>
  </div>
)

const maps = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

/* Whether the office is open right now, by the clock in Dhaka. */
function Hours() {
  const read = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dhaka', weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value])); const m = +p.hour * 60 + +p.minute; return { open: p.weekday !== 'Friday' && m >= 510 && m < 1110, time: `${(+p.hour % 12) || 12}:${p.minute} ${+p.hour < 12 ? 'am' : 'pm'}` } }
  const [now, setNow] = useState(read)
  useEffect(() => { const t = setInterval(() => setNow(read()), 15000); return () => clearInterval(t) }, [])
  return <p className={`hours ${now.open ? 'open' : ''}`}><i />{now.open ? 'Open now' : 'Closed now'}, {now.time} in Dhaka</p>
}

export function Footer() {
  return (
    <footer className="footer deep" id="contact">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <H>Talk to us about your next order</H>
            <Rise as="p" i={1} className="lead">Send your design, the quantities and the date you need it in store.</Rise>
            <Rise i={2} className="actions"><a className="btn btn-white" href={`mailto:${company.email}`}>Email {company.email}</a><a className="btn btn-line" href={`tel:${company.tel}`}>Call {company.phone}</a></Rise>
          </div>
          <Rise i={1} className="card white"><div className="scene-box"><Hello /></div></Rise>
        </div>
        <div className="footer-cards">
          <Rise className="card glassy"><Icon name="factory" /><h3>Factory</h3><p>{company.factory}</p><a href={maps('P.N. Composite Ltd, Konabari, Gazipur, Bangladesh')} target="_blank" rel="noreferrer">Open factory in Google Maps</a></Rise>
          <Rise i={1} className="card glassy"><Icon name="office" /><h3>Corporate HQ</h3><p>{company.hq}</p><a href={maps('Road 20, Gulshan-1, Dhaka 1212, Bangladesh')} target="_blank" rel="noreferrer">Open HQ in Google Maps</a></Rise>
          <Rise i={2} className="card glassy"><Icon name="phone" /><h3>Phone and hours</h3><p>Phone <a href={`tel:${company.tel}`}>{company.phone}</a><br />Fax {company.fax}</p><p>Saturday to Thursday, 8:30 am to 6:30 pm. Closed on Friday.</p><Hours /></Rise>
        </div>
        <div className="footer-links">
          <Link to="/" className="footer-logo" aria-label="P.N. Composite Ltd. home"><img src={LOGO_SRC} alt="" width="230" height="41" /></Link>
          <nav aria-label="Footer">{nav.slice(1).map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</nav>
          <ul className="social" aria-label="Follow us">{social.map(([n, u]) => <li key={n}><a href={u} target="_blank" rel="noreferrer">{n}</a></li>)}</ul>
        </div>
      </div>
      <div className="landscape"><Landscape /></div>
      <p className="copyright"><span className="wrap">Copyright © P.N. Composite Ltd. All rights reserved.</span></p>
    </footer>
  )
}
