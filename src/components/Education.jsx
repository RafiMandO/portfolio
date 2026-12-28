import { education } from '../content.js'
import Rise from './Rise.jsx'

export default function Education() {
  return (
    <section id="education" className="education" data-scene="education">
      <div className="wrap">
        <h2><Rise>{education.heading}</Rise></h2>
        <dl>{education.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
    </section>
  )
}
