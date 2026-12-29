import { about, facts, me, skills } from '../content.js'
import { usePinned } from '../usePinned.js'
import { goTo } from '../smooth.js'
import Portrait from './Portrait.jsx'

const names = skills.groups.flatMap((g) => g.items)
// Five rows, each starting at another tool.
const rows = [0, 1, 2, 3, 4].map((r) => names.map((_, i) => names[(i + r * 4) % names.length]))

// The violet poster first fills the screen. Scrolling closes it into a frame, and the
// text about me comes in from the left, holding on to the edge of the poster.
export default function About() {
  const ref = usePinned()
  return (
    <section id="about" className="about" data-scene="about" ref={ref}>
      <div className="stage">
        <div className="words">
          <h2>About</h2>
          <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <p>{about}</p>
        </div>
        <div className="poster">
          <div className="wall" aria-hidden="true">
            {rows.map((row, r) => (
              <div key={r}>{[0, 1].map((k) => <span key={k}>{row.map((x) => <b key={x}>{x}</b>)}</span>)}</div>
            ))}
          </div>
          <Portrait />
          <div className="line">
            <p>{me.poster.map((x) => <span key={x}>{x} </span>)}</p>
            <button className="btn" onClick={() => goTo(document.getElementById('contact'))}>{me.posterButton}</button>
          </div>
        </div>
      </div>
    </section>
  )
}
