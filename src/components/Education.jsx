import { useRef } from 'react'
import { education, me } from '../content.js'
import Sticker from '../stickers/Sticker.jsx'
import Rise from './Rise.jsx'

// The card turns towards the mouse and its foil moves with it.
export default function Education() {
  const card = useRef(null)
  const { school, field, rows } = education.card
  function tilt(e) {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    card.current.style.setProperty('--tx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    card.current.style.setProperty('--ty', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }
  function rest() {
    card.current.style.removeProperty('--tx')
    card.current.style.removeProperty('--ty')
  }
  return (
    <section id="education" className="education" data-scene="education">
      <div className="wrap">
        <div>
          <h2><Rise>{education.heading}</Rise></h2>
          <p>{education.text}</p>
        </div>
        <div className="stage" onPointerMove={tilt} onPointerLeave={rest}>
          <div className="card" ref={card}>
            <p className="school">{school}</p>
            <Sticker id="cap" />
            <p className="who">{me.name}</p>
            <p>{field}</p>
            <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        </div>
      </div>
    </section>
  )
}
