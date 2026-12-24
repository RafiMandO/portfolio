import { useRef } from 'react'
import { art } from './art.jsx'

// A die-cut sticker: printed in violet until you hover, then in full color.
// With "drag" it can be moved with a mouse or pen. A tap makes it pop.
export default function Sticker({ id, label, drag = false, style, className = '' }) {
  const el = useRef(null)
  const from = useRef(null)
  const at = useRef([0, 0])

  function down(e) {
    if (!drag || e.pointerType === 'touch' || e.button) return
    from.current = [e.clientX - at.current[0], e.clientY - at.current[1]]
    el.current.setPointerCapture(e.pointerId)
    el.current.dataset.held = ''
  }
  function move(e) {
    if (!from.current) return
    at.current = [e.clientX - from.current[0], e.clientY - from.current[1]]
    el.current.style.translate = `${at.current[0]}px ${at.current[1]}px`
  }
  function up() {
    from.current = null
    delete el.current.dataset.held
  }
  function pop() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.current.firstChild.animate(
      [{ scale: '1' }, { scale: '.86 1.12' }, { scale: '1.16 .9' }, { scale: '1' }],
      { duration: 420, easing: 'ease-out' },
    )
  }

  return (
    <span
      ref={el} className={`sticker ${className}`} data-id={id} data-drag={drag || undefined} style={style} aria-hidden="true"
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onClick={pop}
    >
      <svg viewBox="-9 -9 118 118">
        <g className="cut">{art[id]}</g>
        <g>{art[id]}</g>
      </svg>
      {label && <b>{label}</b>}
    </span>
  )
}
