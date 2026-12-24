import { projects } from '../content.js'
import Expenses from '../demos/Expenses.jsx'
import Library from '../demos/Library.jsx'
import Seats from '../demos/Seats.jsx'
import Sticker from '../stickers/Sticker.jsx'

const demos = { expenses: Expenses, library: Library, seats: Seats }

function Project({ project, index }) {
  const Demo = demos[project.demo]
  return (
    <article className="project" style={{ '--k': index }}>
      <div className="info">
        <p className="status">{project.status}</p>
        <h3>{project.name}</h3>
        <p>{project.text}</p>
        <ul>{project.plan.map((x) => <li key={x}>{x}</li>)}</ul>
        <p className="stack">{project.stack.join(' and ')}</p>
        {(project.repo || project.live) && (
          <div className="actions">
            {project.live && <a className="btn" href={project.live}>Open it</a>}
            {project.repo && <a className="btn ghost" href={project.repo}>Source code</a>}
          </div>
        )}
        {project.sticker && <Sticker id={project.sticker} drag />}
      </div>
      {Demo && (
        <div className="demo" role="group" aria-label={`${project.name} concept preview`}>
          <Demo />
          <p className="sample">Concept preview with sample data</p>
        </div>
      )}
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="projects" data-scene="projects">
      <div className="wrap">
        <div className="head">
          <h2>{projects.heading}</h2>
          <p>{projects.intro}</p>
        </div>
        {projects.list.map((p, i) => <Project key={p.name} project={p} index={i} />)}
      </div>
    </section>
  )
}
