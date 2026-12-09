import { profile, projects, skillLayers, experience } from './data'
import heroImg from './assets/hero.png'

const nav = [
  { href: '#werk', label: 'Werk' },
  { href: '#stack', label: 'Stack' },
  { href: '#ervaring', label: 'Ervaring' },
  { href: '#contact', label: 'Contact' },
]

function Thumb({ project }) {
  const url = project.live ? project.live.replace('https://', '') : project.title
  return (
    <div className="window">
      <div className="window-bar">
        <i /><i /><i />
        <span>{url}</span>
      </div>
      {project.image ? (
        <img src={project.image} alt={`Screenshot van ${project.title}`} className="thumb" loading="lazy" />
      ) : (
        <div className="thumb thumb-placeholder" style={{ '--h': project.hue }} role="img" aria-label={`Placeholder voor ${project.title}`}>
          <span className="display">{project.title}</span>
          <small>Voeg een screenshot toe in data.js</small>
        </div>
      )}
    </div>
  )
}

function Project({ project, flip }) {
  return (
    <article className="project">
      <div className={flip ? 'md:order-2' : ''}>
        <Thumb project={project} />
      </div>
      <div>
        <p className="meta">
          {project.type}, {project.year}
        </p>
        <h3 className="display project-title">{project.title}</h3>
        <p className="body-copy">{project.description}</p>
        <ul className="flex flex-wrap gap-2 mt-5">
          {project.stack.map((s) => (
            <li key={s} className="tag">{s}</li>
          ))}
        </ul>
        <div className="flex gap-5 mt-6">
          {project.live && (
            <a className="link" href={project.live} target="_blank" rel="noreferrer">Bekijk live</a>
          )}
          {project.repo && (
            <a className="link" href={project.repo} target="_blank" rel="noreferrer">Bekijk code</a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function App() {
  return (
    <>
      <nav className="nav">
        <div className="container flex items-center justify-between px-6 py-4">
          <a href="#top" className="display font-bold text-lg">{profile.name}</a>
          <ul className="flex gap-5 text-sm">
            {nav.map((n) => (
              <li key={n.href}><a className="nav-link" href={n.href}>{n.label}</a></li>
            ))}
          </ul>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <header id="top" className="hero container px-6 pt-40 pb-32 grid lg:grid-cols-[1.35fr_1fr] gap-12 items-center">
          <div>
            <p className="availability reveal" style={{ '--d': '0ms' }}>
              <span className="dot" /> {profile.available}
            </p>
            <h1 className="display hero-title reveal" style={{ '--d': '100ms' }}>
              {profile.headline}
            </h1>
            <p className="body-copy lead reveal" style={{ '--d': '220ms' }}>{profile.intro}</p>
            <div className="flex flex-wrap gap-4 mt-9 reveal" style={{ '--d': '320ms' }}>
              <a href="#werk" className="btn btn-primary">Bekijk mijn werk</a>
              <a href="#contact" className="btn btn-ghost">Neem contact op</a>
            </div>
            <p className="school reveal" style={{ '--d': '420ms' }}>
              Student aan <img className="logo" src={profile.school.logo} alt={profile.school.name} />
            </p>
          </div>
          <div className="hero-art reveal" style={{ '--d': '200ms' }}>
            <img src={heroImg} alt="" />
            <pre className="code-card reveal" style={{ '--d': '500ms' }} aria-hidden="true"><code>
<span className="c-k">const</span> developer = {'{'}
{'  '}naam: <span className="c-s">'{profile.name}'</span>,
{'  '}rol: <span className="c-s">'{profile.role}'</span>,
'  

{'  '}beschikbaar: <span className="c-k">False</span>,
{'}'}
</code></pre>
          </div>
        </header>

        {/* Werk */}
        <section id="werk" className="container px-6 py-24">
          <h2 className="display section-title">Geselecteerd werk</h2>
          <p className="body-copy mb-6">Een paar projecten waar ik trots op ben.</p>
          {projects.map((p, i) => (
            <Project key={p.title} project={p} flip={i % 2 === 1} />
          ))}
        </section>

        {/* Stack */}
        <section id="stack" className="container px-6 py-24">
          <h2 className="display section-title">Mijn stack in lagen</h2>
          <p className="body-copy mb-10">Van wat de gebruiker ziet tot waar de data staat.</p>
          <div className="layers">
            {skillLayers.map((layer) => (
              <div key={layer.name} className="layer">
                <h3 className="display">{layer.name}</h3>
                <ul className="flex flex-wrap gap-2">
                  {layer.items.map((item) => (
                    <li key={item} className="tag">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Ervaring */}
        <section id="ervaring" className="container px-6 py-24">
          <h2 className="display section-title mb-12">Ervaring</h2>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.period + e.role}>
                {e.logo && <img className="logo logo-lg" src={e.logo} alt={e.company} />}
                <p className="meta">{e.period}</p>
                <h3 className="display text-2xl font-semibold">{e.role}, {e.company}</h3>
                <p className="body-copy mt-2">{e.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Contact */}
        <section id="contact" className="container px-6 py-28">
          <h2 className="display section-title">Heb je een idee? Laten we praten.</h2>
          <a className="mail display" href={`mailto:${profile.email}`}>{profile.email}</a>
          <ul className="flex flex-wrap gap-6 mt-8">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a className="link" href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="container px-6 py-10 text-sm" style={{ color: 'var(--muted)' }}>
        © {new Date().getFullYear()} {profile.name}. Gebouwd met React, Vite en Tailwind.
      </footer>
    </>
  )
}
