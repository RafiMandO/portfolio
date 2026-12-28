import { useEffect, useRef, useState } from 'react'
import Sticker from '../stickers/Sticker.jsx'

const ids = ['python', 'rickshaw', 'csharp', 'coin', 'java', 'pad', 'cap', 'cpp', 'book']

// A gap in the lettering where one sticker replaces the next.
export default function Slot({ every = 1100 }) {
  const box = useRef(null)
  const [at, setAt] = useState(0)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer = 0
    const seen = new IntersectionObserver(([e]) => {
      clearInterval(timer)
      if (e.isIntersecting) timer = setInterval(() => !document.hidden && setAt((n) => (n + 1) % ids.length), every)
    })
    seen.observe(box.current)
    return () => {
      clearInterval(timer)
      seen.disconnect()
    }
  }, [every])

  return <span className="slot" ref={box} aria-hidden="true"><Sticker key={at} id={ids[at]} /></span>
}
