import { useState } from 'react'
import { Facts, H, Icon, PageHead, Rise } from '../components.jsx'
import { Accessories, Garments, HeadProjects, Logistics, Retail, Scene, Spinning, Textile } from '../art/scenes.jsx'
import { PathMap } from '../art/interactive.jsx'
import { orderArt } from '../art/stations.jsx'
import { ventures, VIDEO } from '../data.js'

const art = { garments: [Garments, 'Cutting to packing'], textile: [Textile, 'Matched in our lab'], spinning: [Spinning, 'Melange and fashion yarn'], accessories: [Accessories, 'Thread, tape and elastic'], logistics: [Logistics, 'Sea and air'], retail: [Retail, 'Ready for the shop floor'] }
const tones = ['white', 'pale', 'dark', 'white', 'pale', 'white']
const route = ['spinning', 'textile', 'accessories', 'garments', 'logistics', 'retail'].map((id) => { const v = ventures.find((x) => x.id === id); return [v.name, v.short] })

function Film() {
  const [play, setPlay] = useState(false)
  return (
    <div className="film">
      {play
        ? <iframe src={`https://www.youtube-nocookie.com/embed/${VIDEO}?autoplay=1`} title="P.N. Composite Ltd. company profile" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        : <button onClick={() => setPlay(true)}><img src={`https://i.ytimg.com/vi/${VIDEO}/hqdefault.jpg`} alt="" loading="lazy" /><span className="btn btn-white">Play the company film</span></button>}
    </div>
  )
}

export default function Projects() {
  return (
    <>
      <PageHead title="Ventures we thrive in" art={HeadProjects}>Committed to creating value through synergistic partnership.</PageHead>
      <section className="deep"><div className="wrap block"><div className="section-head"><H>The route your order takes</H><p>Six businesses in one group, joined from the first fibre to the shop floor.</p></div><PathMap stops={route} art={orderArt} label="Order route" /></div></section>
      <section className="wrap block ventures">
        {ventures.map((v, k) => (
          <Rise as="article" key={v.id} id={v.id} className={`card ${tones[k]} venture`}>
            <Scene art={art[v.id][0]} label={art[v.id][1]} />
            <div className="card-body"><Icon name={v.id} /><div><h2>{v.name}</h2><p>{v.body}</p>{v.facts.length > 0 && <Facts items={v.facts} />}</div></div>
          </Rise>
        ))}
      </section>
      <section className="wrap block flush film-row"><H>See the people and the factory behind the work</H><Rise><Film /></Rise></section>
    </>
  )
}
