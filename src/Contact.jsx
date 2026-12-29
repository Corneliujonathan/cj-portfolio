import { useState } from 'react'
import { me } from './data'

const KEY = import.meta.env.VITE_WEB3FORMS_KEY

export default function Contact({ category, setCategory, options }) {
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (!KEY) {
      const body = Object.entries(data).filter(([k]) => k !== 'botcheck').map(([k, v]) => `${k}: ${v}`).join('\n')
      window.location.href = `mailto:${me.email}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(body)}`
      setStatus('Your email app should open with a draft. The enquiry is not sent until you send that email.')
      return
    }
    setBusy(true); setStatus('')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, access_key: KEY, subject: 'Portfolio enquiry' })
      })
      const out = await res.json()
      if (!out.success) throw new Error()
      form.reset(); setCategory('')
      setStatus('Enquiry sent.')
    } catch {
      setStatus(`The enquiry was not sent. Try again, or email ${me.email}.`)
    } finally { setBusy(false) }
  }

  return (
    <section id="contact">
      <h2>Have a project in mind? Let’s build something valuable together.</h2>
      <div className="split">
        <form onSubmit={submit}>
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Company name<input name="company" autoComplete="organization" /></label>
          <label>Email address<input name="email" type="email" required autoComplete="email" /></label>
          <label>Project category
            <select name="category" required value={category} onChange={e => setCategory(e.target.value)}>
              <option value="">Choose one</option>
              {[...options, 'Something else'].map(o => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label>Estimated budget<input name="budget" placeholder="Amount and currency" /></label>
          <label className="wide">Project description<textarea name="description" rows="5" required /></label>
          <input type="checkbox" name="botcheck" className="hp" tabIndex="-1" autoComplete="off" />
          <button className="btn" disabled={busy}>{busy ? 'Sending…' : 'Send enquiry'}</button>
          <p className="wide" role="status">{status}</p>
        </form>
        <address>
          <a href={me.whatsapp} target="_blank" rel="noreferrer" className="btn">Message on WhatsApp</a>
          <a href={`mailto:${me.email}`}>{me.email}</a>
          <a href="tel:+917200057122">{me.phone}</a>
          <a href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={me.github} target="_blank" rel="noreferrer">GitHub</a>
          <span>Chennai, Tamil Nadu, India</span>
        </address>
      </div>
    </section>
  )
}
