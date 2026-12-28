import { useEffect, useRef, useState } from 'react'

// Slides its text up into place the first time it comes on screen.
export default function Rise({ children }) {
  const box = useRef(null)
  const [up, setUp] = useState(false)
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      setUp(true)
      seen.disconnect()
    }, { rootMargin: '0px 0px -6% 0px' })
    seen.observe(box.current)
    return () => seen.disconnect()
  }, [])
  return <span className="rise" ref={box} data-up={up}><span>{children}</span></span>
}
