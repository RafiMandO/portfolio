import { useRef, useState } from 'react'
import { featured, projects } from '../content.js'
import Expenses from '../demos/Expenses.jsx'
import Library from '../demos/Library.jsx'
import Seats from '../demos/Seats.jsx'
import { earn } from '../badges.js'
import { useProgress } from '../useProgress.js'
import Rise from './Rise.jsx'
import SpreadWord from './SpreadWord.jsx'

const demos = { expenses: Expenses, library: Library, seats: Seats }

const shots = import.meta.glob('../assets/cafe/*.webp', { eager: true, import: 'default' })

function Links({ project }) {
  if (!project.repo && !project.live) return null
  return (
    <div className="actions">
      {project.live && <a className="btn" href={project.live}>Open it</a>}
      {project.repo && <a className="btn ghost" href={project.repo}>Source code</a>}
    </div>
  )
}

function Featured() {
  const panel = useProgress(1, 1.2)
  const [open, setOpen] = useState(0)
  const seen = useRef(new Set([0]))
  const show = (i) => {
    setOpen(i)
    if (seen.current.add(i).size === featured.screens.length) earn('screens')
  }
  return (
    <article className="featured">
      <div className="info">
        <div>
          <p className="status">{featured.status}</p>
          <h3><Rise>{featured.name}</Rise></h3>
        </div>
        <div>
          <p>{featured.text}</p>
          <ul>{featured.points.map((x) => <li key={x}>{x}</li>)}</ul>
          <p className="stack">{featured.stack.join(' and ')}</p>
          <Links project={featured} />
        </div>
      </div>
      <div className="grow" ref={panel}>
        <div className="panel">
          <div className="tabs" role="group" aria-label="Choose a screen">
            {featured.screens.map((x, i) => (
              <button key={x.tab} type="button" aria-pressed={i === open} onClick={() => show(i)}>{x.tab}</button>
            ))}
          </div>
          <div className="shots">
            {featured.screens.map((x, i) => (
              <img key={x.tab} src={shots[`../assets/cafe/${x.file}`]} alt={x.alt} width="1600" height="1000" loading="lazy" data-on={i === open} aria-hidden={i !== open} />
            ))}
          </div>
          <p className="note">{featured.note}</p>
        </div>
      </div>
    </article>
  )
}

// The preview starts small and grows to full size as it scrolls into view.
function Project({ project }) {
  const panel = useProgress(1, 1.2)
  const Demo = demos[project.demo]
  return (
    <article className="project">
      <div className="info">
        <p className="status">{project.status}</p>
        <h3><Rise>{project.name}</Rise></h3>
        <p>{project.text}</p>
        <ul>{project.plan.map((x) => <li key={x}>{x}</li>)}</ul>
        <p className="stack">{project.stack.join(' and ')}</p>
        <Links project={project} />
      </div>
      {Demo && (
        <div className="grow" ref={panel}>
          <div className="panel">
            <div className="demo" role="group" aria-label={`${project.name} concept preview`}>
              <Demo />
              <p className="sample">Concept preview with sample data</p>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="projects" data-scene="projects">
      <SpreadWord>Projects</SpreadWord>
      <div className="wrap">
        <Featured />
        <div className="head">
          <h2><Rise>{projects.heading}</Rise></h2>
          <p>{projects.intro}</p>
        </div>
        {projects.list.map((p) => <Project key={p.name} project={p} />)}
      </div>
    </section>
  )
}
