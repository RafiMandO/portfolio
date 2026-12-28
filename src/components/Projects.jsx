import { projects } from '../content.js'
import Expenses from '../demos/Expenses.jsx'
import Library from '../demos/Library.jsx'
import Seats from '../demos/Seats.jsx'
import Sticker from '../stickers/Sticker.jsx'
import { useProgress } from '../useProgress.js'
import Rise from './Rise.jsx'
import SpreadWord from './SpreadWord.jsx'

const demos = { expenses: Expenses, library: Library, seats: Seats }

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
        {(project.repo || project.live) && (
          <div className="actions">
            {project.live && <a className="btn" href={project.live}>Open it</a>}
            {project.repo && <a className="btn ghost" href={project.repo}>Source code</a>}
          </div>
        )}
      </div>
      {Demo && (
        <div className="grow" ref={panel}>
          <div className="panel">
            <div className="demo" role="group" aria-label={`${project.name} concept preview`}>
              <Demo />
              <p className="sample">Concept preview with sample data</p>
            </div>
            {project.sticker && <Sticker id={project.sticker} drag />}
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
        <div className="head">
          <h2><Rise>{projects.heading}</Rise></h2>
          <p>{projects.intro}</p>
        </div>
        {projects.list.map((p) => <Project key={p.name} project={p} />)}
      </div>
    </section>
  )
}
