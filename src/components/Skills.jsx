import { skills } from '../content.js'
import Rise from './Rise.jsx'

// Each row floods violet under the mouse and its tools run past in large letters.
export default function Skills() {
  return (
    <section id="skills" className="skills" data-scene="skills">
      <div className="wrap"><h2><Rise>{skills.heading}</Rise></h2></div>
      <ul className="rows-big">
        {skills.groups.map((g) => (
          <li key={g.name}>
            <div className="wrap">
              <h3>{g.name}</h3>
              <p>{g.items.join(', ')}</p>
            </div>
            <div className="flood" aria-hidden="true">
              <div>{[0, 1].map((k) => <span key={k}>{Array(3).fill(g.items).flat().map((x, i) => <b key={i}>{x}</b>)}</span>)}</div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
