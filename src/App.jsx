import ContactForm from './ContactForm.jsx'
import { education, experience, profile, projects, skills } from './content.js'
import { duration, monthName } from './dates.js'
import { useScroll } from './useScroll.js'

const SECTIONS = ['experience', 'skills', 'projects', 'contact']
const short = (url) => url.replace(/^https?:\/\/(www\.)?|\/$/g, '')

function External({ url, children, ...rest }) {
  return <a href={url} target="_blank" rel="noreferrer" {...rest}>{children}</a>
}

// A shell prompt that types itself out. Decorative: every section also has a real heading.
function Prompt({ children }) {
  return (
    <p className="prompt" aria-hidden="true" data-in>
      <b>~ $</b> <span className="typed" style={{ '--n': children.length }}>{children}</span>
    </p>
  )
}

export default function App() {
  const active = useScroll(SECTIONS)
  const facts = [
    ['Role', 'Full Stack Engineer'],
    ['Company', 'CyWift'],
    ['Experience', duration(profile.workingSince)],
    ['Stack', 'React, Node.js, TypeScript, Python'],
    ['Location', profile.location],
  ]

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="bar">
        <a className="home" href="#main">hesham@portfolio</a>
        <nav aria-label="Main">
          {SECTIONS.map((id) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{id}</a>
          ))}
        </nav>
      </header>

      <main id="main">
        <div className="wrap hero">
          <div className="intro">
            <Prompt>whoami</Prompt>
            <h1>{profile.name}</h1>
            <p className="lead">{profile.headline}</p>
            <dl className="facts">
              {facts.map(([label, value], i) => (
                <div key={label} style={{ '--i': i }}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            <p className="actions">
              <a className="button" href="#contact">Contact me</a>
              <a className="button plain" href={profile.resume} download>Resume</a>
              <External className="button plain" url={profile.github}>GitHub</External>
              <External className="button plain" url={profile.linkedin}>LinkedIn</External>
            </p>
          </div>
          <figure className="pane photo">
            <figcaption className="title" aria-hidden="true">hesham.jpg</figcaption>
            <img src="./hesham.webp" width="960" height="1200" alt="Hesham Reza, smiling, in a beige suit with arms crossed" />
          </figure>
        </div>

        <section id="experience" className="wrap">
          <Prompt>git log --graph experience</Prompt>
          <h2 data-in>Experience</h2>
          <ol className="log">
            {experience.map((job) => (
              <li key={job.company} data-in>
                <div>
                <p className="when">
                  {monthName(job.start)} to {monthName(job.end)} <span>{duration(job.start, job.end)}</span>
                </p>
                <h3>{job.role}</h3>
                <p className="company">{job.company}</p>
                </div>
                <ul>{job.points.map((point, i) => <li key={point} style={{ '--i': i }}>{point}</li>)}</ul>
              </li>
            ))}
          </ol>
        </section>

        <section id="skills" className="wrap">
          <Prompt>tree skills education</Prompt>
          <h2 data-in>Skills</h2>
          <div className="trees">
            <div data-in>
              <h3>skills/</h3>
              <ul className="tree">
                {skills.map(([group, list], i) => (
                  <li key={group} style={{ '--i': i }}><b>{group}</b><span>{list}</span></li>
                ))}
              </ul>
            </div>
            <div data-in>
              <h3>education/</h3>
              <ul className="tree">
                <li style={{ '--i': 0 }}><b>{education.degree}</b><span>{education.school}, {education.dates}</span></li>
                <li style={{ '--i': 1 }}><b>Certification</b><span>{education.certification}</span></li>
                <li style={{ '--i': 2 }}><b>Languages</b><span>{education.languages}</span></li>
              </ul>
            </div>
          </div>
        </section>

        <section id="projects" className="wrap">
          <Prompt>ls projects</Prompt>
          <h2 data-in>Projects</h2>
          <div className="projects">
            {projects.map((p) => (
              <article className="pane" key={p.slug} data-in>
                <p className="title" aria-hidden="true">{p.slug}</p>
                <div className="shot"><img src={p.image} width="1200" height="750" loading="lazy" alt={`${p.name} homepage`} /></div>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                {p.tags.length > 0 && <p className="tags">{p.tags.join(' · ')}</p>}
                <External className="view" url={p.url} aria-label={`View ${p.name}`}>View {short(p.url)} <span aria-hidden="true">↗</span></External>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="wrap">
          <Prompt>./contact.sh</Prompt>
          <h2 data-in>Contact</h2>
          <div className="contact">
            <div className="pane" data-in>
              <h3 className="title">details</h3>
              <dl>
                <div><dt>Email</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
                <div><dt>LinkedIn</dt><dd><External url={profile.linkedin}>{short(profile.linkedin)}</External></dd></div>
                <div><dt>GitHub</dt><dd><External url={profile.github}>{short(profile.github)}</External></dd></div>
                <div><dt>Location</dt><dd>{profile.location}</dd></div>
                <div><dt>Resume</dt><dd><a href={profile.resume} download>Download PDF</a></dd></div>
              </dl>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="wrap">{profile.name}, {new Date().getFullYear()}</footer>
    </>
  )
}
