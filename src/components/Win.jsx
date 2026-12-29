import { useEffect, useRef, useState } from 'react'
import { win } from '../content.js'
import { earn } from '../badges.js'
import { goTo } from '../smooth.js'
import { useProgress } from '../useProgress.js'
import Rise from './Rise.jsx'

const { shots, limit } = win.game

// A new spot that is never close to the last one.
function spot(last) {
  let next
  do next = { x: 8 + Math.random() * 84, y: 12 + Math.random() * 76 }
  while (last && Math.hypot(next.x - last.x, next.y - last.y) < 25)
  return next
}

// A podium that rises while it scrolls into view, and an aim game played on it.
// The mouse becomes a crosshair over it. The clock starts on the first hit.
export default function Win() {
  const podium = useProgress(1, 1)
  const aim = useRef(null)
  const stage = useRef(null)
  const target = useRef(null)
  const typed = useRef(false)
  const began = useRef(0)
  const [game, setGame] = useState({ on: false, hits: 0 })
  const [clock, setClock] = useState(0)
  const [result, setResult] = useState(null)
  const won = result !== null && result < limit
  const running = game.on && game.hits > 0

  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setClock((performance.now() - began.current) / 1000), 100)
    return () => clearInterval(timer)
  }, [running])

  // With a keyboard, the next target takes over the focus.
  useEffect(() => { if (game.on && typed.current) target.current?.focus({ preventScroll: true }) }, [game])

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    aim.current.style.translate = `${e.clientX - r.left}px ${e.clientY - r.top}px`
  }

  function start(e) {
    typed.current = e.detail === 0
    setClock(0)
    setResult(null)
    setGame({ on: true, hits: 0, at: spot() })
    goTo(stage.current, 'end')
  }

  function hit(e) {
    typed.current = e.type === 'click'
    const now = performance.now()
    if (game.hits === 0) began.current = now
    if (game.hits + 1 < shots) return setGame({ on: true, hits: game.hits + 1, at: spot(game.at) })
    const time = (now - began.current) / 1000
    setGame({ on: false, hits: shots })
    setResult(time)
    earn('aim')
    if (time < limit) earn('first')
  }

  let line = win.game.rule
  if (game.on) line = `${game.hits}/${shots} hit, ${clock.toFixed(1)} s`
  else if (result !== null) line = `${result.toFixed(2)} s. ${won ? win.game.won : win.game.lost}`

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
      <div className="stage-game" ref={stage}>
        <div className="play wrap">
          <button className="btn" onClick={start}>{game.on ? 'Start over' : result === null ? win.game.button : 'Play again'}</button>
          <p role={game.on ? undefined : 'status'}>{line}</p>
        </div>
        <div className="podium" ref={podium} onPointerMove={move} data-on={game.on}>
          <div className="step second" aria-hidden="true"><b>2</b><span>{win.name}</span></div>
          <div className="step first" data-won={won} aria-hidden="true"><b>1</b><span>{won ? win.game.you : win.next}</span></div>
          <div className="step third" aria-hidden="true"><b>3</b></div>
          {game.on && (
            <button
              key={game.hits} ref={target} className="target" aria-label={`Target ${game.hits + 1} of ${shots}`}
              style={{ left: `${game.at.x}%`, top: `${game.at.y}%` }}
              onPointerDown={(e) => { if (e.button === 0) hit(e) }} onClick={(e) => { if (e.detail === 0) hit(e) }}
            />
          )}
          <i className="aim" ref={aim} />
        </div>
      </div>
    </section>
  )
}
