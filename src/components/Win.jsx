import { useRef } from 'react'
import { win } from '../content.js'
import { useProgress } from '../useProgress.js'
import Rise from './Rise.jsx'

// A podium that rises while it scrolls into view. The mouse becomes a crosshair over it.
export default function Win() {
  const podium = useProgress(1, 1)
  const aim = useRef(null)
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    aim.current.style.translate = `${e.clientX - r.left}px ${e.clientY - r.top}px`
  }
  return (
    <section id="gaming" className="win" data-scene="gaming">
      <div className="wrap">
        <h2><Rise>{win.heading}</Rise></h2>
        <div className="told">
          <p>{win.text}</p>
          <dl>{win.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          {win.post && <a className="btn ghost" href={win.post}>See the post</a>}
        </div>
      </div>
      <div className="podium" ref={podium} onPointerMove={move} aria-hidden="true">
        <div className="step second"><b>2</b><span>{win.name}</span></div>
        <div className="step first"><b>1</b><span>{win.next}</span></div>
        <div className="step third"><b>3</b></div>
        <i className="aim" ref={aim} />
      </div>
    </section>
  )
}
