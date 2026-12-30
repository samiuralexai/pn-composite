import { useState } from 'react'
import { Facts, H, PageHead, Rise } from '../components.jsx'
import { HeadCareer } from '../art/scenes.jsx'
import { company } from '../data.js'

export default function Career() {
  const [sent, setSent] = useState(false)
  /* There is no form backend yet, so the application opens as a ready-written email.
     To post it to a server instead, replace the body of this function. */
  const submit = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    const name = `${f.first} ${f.last}`.trim()
    const body = `Name: ${name}\nEmail: ${f.email}\nPhone: ${f.phone || '-'}\n\n${f.message}\n\n(Please attach your CV before sending.)`
    window.location.href = `mailto:${company.hr}?subject=${encodeURIComponent(`Job application: ${name}`)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  return (
    <>
      <PageHead title="Build your career with us" art={HeadCareer}>Tell us about yourself and the work you want to do.</PageHead>
      <section className="wrap block career">
        <div>
          <H>Apply to work with us</H>
          <p>Fill in the form and we’ll prepare an email to our HR team. Attach your CV (up to 15 MB) and send it.</p>
          <Facts items={[['HR email', <a href={`mailto:${company.hr}`}>{company.hr}</a>], ['Phone', <a href={`tel:${company.tel}`}>{company.phone}</a>], ['Corporate HQ', company.hq]]} />
        </div>
        <Rise className="card white"><form onSubmit={submit}>
          <label>First name<input name="first" autoComplete="given-name" required /></label>
          <label>Last name<input name="last" autoComplete="family-name" required /></label>
          <label className="full">Email<input name="email" type="email" autoComplete="email" required /></label>
          <label className="full">Phone (optional)<input name="phone" type="tel" autoComplete="tel" /></label>
          <label className="full">Which role are you interested in, and why?<textarea name="message" rows="6" required /></label>
          <button className="btn btn-green full">Prepare my email</button>
          <p className="full form-note" role="status">{sent && <>Your email app should now be open. Attach your CV and press send. If nothing opened, write to {company.hr}.</>}</p>
        </form></Rise>
      </section>
    </>
  )
}
