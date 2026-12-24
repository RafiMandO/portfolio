import { useEffect, useRef, useState } from 'react'
import poster from '../assets/core.webp'

// The fixed 3D scene behind the page. A still picture shows until it is ready,
// and stays if the browser has no WebGL.
export default function Backdrop() {
  const canvas = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let scene
    let gone = false
    import('../scene/core.js')
      .then(({ createCore }) => {
        if (gone) return
        scene = createCore(canvas.current)
        setReady(true)
      })
      .catch((error) => console.info('3D scene is off, showing the still picture:', error.message))
    return () => {
      gone = true
      scene?.dispose()
    }
  }, [])

  return (
    <div className="backdrop" aria-hidden="true">
      {!ready && <img src={poster} alt="" />}
      <canvas ref={canvas} data-ready={ready} />
    </div>
  )
}
