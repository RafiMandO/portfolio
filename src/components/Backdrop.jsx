import { useEffect, useRef, useState } from 'react'

// The fixed 3D balloons behind the page. Without WebGL the page simply stays black.
export default function Backdrop() {
  const canvas = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let scene
    let gone = false
    import('../scene/balloons.js')
      .then(({ createBalloons }) => {
        if (gone) return
        scene = createBalloons(canvas.current)
        setReady(true)
      })
      .catch((error) => console.info('3D is off:', error.message))
    return () => {
      gone = true
      scene?.dispose()
    }
  }, [])

  return <div className="backdrop" aria-hidden="true"><canvas ref={canvas} data-ready={ready} /></div>
}
