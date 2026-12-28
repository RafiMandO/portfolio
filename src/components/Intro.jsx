import { useEffect, useRef, useState } from 'react'
import { me } from '../content.js'
import Slot from './Slot.jsx'

const LENGTH = 1300
const KEY = 'intro-seen'

function wanted() {
  if (location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return !sessionStorage.getItem(KEY)
  } catch {
    return false
  }
}

// A short opening, once per visit: the initials part, stickers run between them, then it lifts.
// Any click, key or scroll skips it.
export default function Intro() {
  const [stage, setStage] = useState(() => (wanted() ? 'on' : 'off'))
  const count = useRef(null)

  // The first screen waits with its own entrance until the opening lifts.
  useState(() => stage === 'on' && document.documentElement.style.setProperty('--wait', `${LENGTH + 100}ms`))

  useEffect(() => {
    if (stage !== 'on') return
    const start = performance.now()
    const leave = () => setStage('leaving')
    const timer = setInterval(() => {
      const part = Math.min(1, (performance.now() - start) / LENGTH)
      count.current.textContent = String(Math.round(part * 100)).padStart(3, '0')
      if (part === 1) leave()
    }, 40)
    const skip = ['pointerdown', 'keydown', 'wheel', 'touchmove']
    skip.forEach((name) => addEventListener(name, leave, { passive: true }))
    return () => {
      clearInterval(timer)
      skip.forEach((name) => removeEventListener(name, leave))
    }
  }, [stage])

  useEffect(() => {
    if (stage !== 'leaving') return
    try {
      sessionStorage.setItem(KEY, '1')
    } catch { /* The opening plays again next time. */ }
    const timer = setTimeout(() => setStage('off'), 700)
    return () => clearTimeout(timer)
  }, [stage])

  if (stage === 'off') return null
  const names = me.name.split(' ')
  return (
    <div className="intro" data-stage={stage} aria-hidden="true">
      <p><span>{names[0][0]}</span><Slot every={210} /><span>{names.at(-1)[0]}</span></p>
      <b ref={count}>000</b>
    </div>
  )
}
