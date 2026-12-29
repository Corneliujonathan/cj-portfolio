import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Menu, X } from 'lucide-react'
import { me, services, skills, projects, experience } from './data'
import Contact from './Contact'
import './styles.css'

const Link = ({ href, children, className }) => href
  ? <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a> : null

function Project({ p }) {
  return (
    <article className="project">
      <div className="preview">
        {p.image ? <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
          : <ol aria-label="Project flow">{p.flow.map(f => <li key={f}>{f}</li>)}</ol>}
      </div>
      <div>
        <h3>{p.title}</h3>
        <p>{p.overview}</p>
        <details><summary>Case study</summary><p>{p.focus}</p></details>
        <ul className="tags">{p.tech.map(t => <li key={t}>{t}</li>)}</ul>
        <p className="row"><Link href={p.demo}>Live demo</Link><Link href={p.repo}>GitHub repository</Link></p>
      </div>
    </article>
  )
}

function App() {
  const [open, setOpen] = useState(false)
  const [category, setCategory] = useState('')
  const names = Object.values(services).flat().map(s => s[0])
  const enquire = name => { setCategory(name); document.getElementById('contact').scrollIntoView() }
  return (
    <>
      <header>
        <a href="#home" className="logo">CJ</a>
        <button className="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          {['Home','About','Services','Skills','Projects','Contact'].map(n => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}
          <a href="#contact" className="btn">Let’s talk</a>
        </nav>
      </header>
      <main>
        <section id="home" className="hero">
          <div>
            <h1>{me.name}</h1>
            <p className="role">Freelance Web Developer &amp; Data Analyst</p>
            <p className="headline">Building digital experiences. Transforming data into business insights.</p>
            <p>I help businesses and startups establish their digital presence through modern web development and turn complex data into meaningful business insights through analytics and visualisation.</p>
            <p className="row">
              <a className="btn" href="#projects">Explore my work</a>
              <a className="btn ghost" href="#contact">Hire me</a>
              {me.resume && <a href={me.resume} download>Download resume</a>}
              <Link href={me.linkedin}>LinkedIn</Link><Link href={me.github}>GitHub</Link>
            </p>
          </div>
          <svg className="mono" viewBox="0 0 320 320" role="img" aria-label="CJ monogram">
            <path d="M150 90a75 75 0 1 0 0 140" />
            <path d="M235 85v110a45 45 0 0 1-80 28" />
            {[40,70,55,100].map((h, i) => <rect key={i} x={60 + i * 55} y={305 - h / 2} width="30" height={h / 2} rx="3" />)}
          </svg>
        </section>
        <section id="about">
          <h2>About me</h2>
          <p>I’m an Electrical and Electronics Engineering graduate with hands-on experience in website development, databases, Python programming and business analytics. I like combining software development with data analytics to solve real business problems.</p>
        </section>
        <section id="services">
          <h2>Services</h2>
          <div className="split">{Object.entries(services).map(([group, list]) => (
            <div key={group}><h3>{group}</h3>{list.map(([n, d]) => (
              <div className="service" key={n}><div><h4>{n}</h4><p>{d}</p></div>
                <button className="btn ghost" onClick={() => enquire(n)} aria-label={`Enquire about ${n}`}>Enquire</button></div>
            ))}</div>
          ))}</div>
        </section>
        <section id="skills">
          <h2>Technical skills</h2>
          {Object.entries(skills).map(([g, list]) => <div className="skill" key={g}><h3>{g}</h3><ul className="tags">{list.map(s => <li key={s}>{s}</li>)}</ul></div>)}
        </section>
        <section id="projects"><h2>Featured projects</h2>{projects.map(p => <Project key={p.title} p={p} />)}</section>
        <section id="experience">
          <h2>Experience and activities</h2>
          <dl>{experience.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        </section>
        <Contact category={category} setCategory={setCategory} options={names} />
      </main>
      <footer>© {new Date().getFullYear()} {me.name}</footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
