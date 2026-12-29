import * as THREE from 'three'
import { buildSign, studio } from './shapes.js'

const { clamp, lerp, smoothstep } = THREE.MathUtils

// name, foil, thickness, resting turn
const parts = [
  ['open', 'violet', 0.35, [0.1, 0.4, 0.12]],
  ['close', 'violet', 0.35, [-0.1, -0.45, -0.1]],
  ['hash', 'steel', 0.25, [0.2, -0.35, -0.16]],
  ['semicolon', 'silver', 0.38, [0.1, 0.3, -0.1]],
  ['star', 'silver', 0.27, [0.3, 0.45, 0.2]],
  ['plus', 'violet', 0.36, [-0.3, 0.4, 0.3]],
  ['less', 'steel', 0.33, [0.2, 0.4, 0.1]],
  ['slash', 'silver', 0.34, [0.2, -0.4, 0.1]],
]

// Where each part floats in each section: x and y from -1 to 1 over the screen, then size.
const away = [[-1.5, 0.5, 0.5], [1.5, 0.5, 0.5], [1.5, -0.4, 0.5], [-1.5, -0.5, 0.5], [1.4, 1.4, 0.5], [-1.4, 1.4, 0.5], [-1.5, 0, 0.5], [1.5, 0, 0.5]]
const wide = {
  hero: [[0.16, 0.42, 0.94], [0.8, 0.26, 0.92], [0.48, 0.3, 0.92], [0.03, -0.06, 0.6], [0.46, 0.78, 0.44], [0.62, -0.1, 0.42], [-0.2, 0.02, 0.48], [0.66, 0.78, 0.4]],
  about: away,
  skills: away,
  projects: away,
  education: [[0.42, 0.48, 0.74], [0.88, 0.46, 0.74], [0.65, 0.5, 0.72], [1.5, -0.5, 0.5], [0.2, 0.72, 0.42], [-0.12, 0.66, 0.38], [-1.5, 0, 0.5], [-0.46, 0.7, 0.36]],
  gaming: away,
  contact: [away[0], away[1], away[2], away[3], [-0.09, 0.2, 0.4], away[5], away[6], away[7]],
}
const tall = {
  hero: [[-0.55, -0.26, 0.86], [0.62, -0.14, 0.9], [0.04, -0.3, 0.86], [-0.7, -0.56, 0.42], [0.78, 0.2, 0.42], [0.66, -0.6, 0.5], [-0.1, -0.62, 0.46], [0.34, 0.08, 0.4]],
  about: away,
  skills: away,
  projects: away,
  education: [[-0.62, 0.5, 0.62], [0.68, 0.42, 0.64], [0.04, 0.46, 0.66], [1.6, -0.5, 0.5], [-0.2, 0.78, 0.36], [0.42, 0.74, 0.36], [-1.6, 0, 0.5], [1.6, 0.5, 0.5]],
  gaming: away,
  contact: away,
}

export function createBalloons(canvas) {
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  const scene = new THREE.Scene()
  const environment = studio(renderer)
  scene.environment = environment
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60)
  camera.position.z = 14
  const half = Math.tan((13 * Math.PI) / 180) * 14

  const foil = (color, roughness) => new THREE.MeshStandardMaterial({ color, metalness: 1, roughness })
  const foils = { violet: foil('#a566ff', 0.2), steel: foil('#8f88a6', 0.16), silver: foil('#e9e6f2', 0.15) }
  const items = parts.map(([name, tone, fat, turn], i) => {
    const mesh = buildSign(name, foils[tone], fat)
    scene.add(mesh)
    return { mesh, turn, i, x: 0, y: 0, s: 0, px: 0, py: 0, vx: 0, vy: 0, spin: 0 }
  })

  let stops = []
  let width = 1
  let height = 1
  let time = 0
  let last = 0
  let shown = true

  function measure() {
    stops = [...document.querySelectorAll('[data-scene]')].map((el) => {
      const r = el.getBoundingClientRect()
      const top = r.top + scrollY
      const spare = Math.max(0, r.height - height)
      // Balloons are in place before their section has fully arrived.
      const early = top > 0 && el.dataset.scene !== 'about' ? height * 0.4 : 0
      return { name: el.dataset.scene, from: top - early, to: top + Math.max(0, spare - height * 0.3) }
    })
  }

  // Blends the places of the two sections around the current scroll position.
  function places() {
    const set = width < height ? tall : wide
    const y = scrollY
    let i = 0
    while (i < stops.length - 1 && y >= stops[i + 1].from) i++
    const a = set[stops[i]?.name] || set.hero
    const next = stops[i + 1]
    if (!next || y <= stops[i].to) return a.map((p) => [...p])
    const t = smoothstep((y - stops[i].to) / Math.max(1, next.from - stops[i].to), 0, 1)
    return a.map((p, n) => p.map((v, k) => lerp(v, set[next.name][n][k], t)))
  }

  const pointer = { x: 9, y: 9 }
  const onPointer = (e) => {
    pointer.x = (e.clientX / width) * 2 - 1
    pointer.y = 1 - (e.clientY / height) * 2
  }
  // A press near a balloon kicks it away and makes it spin.
  const onPress = (e) => {
    onPointer(e)
    const aspect = width / height
    for (const o of items) {
      const dx = (o.x + o.px - pointer.x) * aspect
      const dy = o.y + o.py - pointer.y
      const d = Math.hypot(dx, dy) || 1
      if (d > 0.36) continue
      o.vx += ((dx / d) * 2.4) / aspect
      o.vy += (dy / d) * 2.4
      o.spin += 5
    }
  }
  const onLeave = () => { pointer.x = 9 }

  function render(dt, settle) {
    const aspect = width / height
    const size = half * 0.31 * clamp(aspect, 0.55, 1.15)
    const goal = places()
    const ease = settle ? 1 : 1 - Math.exp(-dt * 5)
    let any = false
    for (const o of items) {
      const [x, y, s] = goal[o.i]
      o.x += (x - o.x) * ease
      o.y += (y - o.y) * ease
      o.s += (s - o.s) * ease
      // The mouse pushes the balloons away and they float back.
      if (!settle) {
        const dx = (o.x + o.px - pointer.x) * aspect
        const dy = o.y + o.py - pointer.y
        const d = Math.hypot(dx, dy) || 1
        const push = Math.max(0, 1 - d / 0.62) ** 2 * 7
        o.vx += ((dx / d) * push / aspect - o.px * 9 - o.vx * 2.6) * dt
        o.vy += ((dy / d) * push - o.py * 9 - o.vy * 2.6) * dt
        o.px += o.vx * dt
        o.py += o.vy * dt
        o.spin += (o.vx - o.vy) * dt * 1.6 - o.spin * dt * 0.8
      }
      const bob = still.matches ? 0 : 1
      const wx = (o.x + o.px) * half * aspect
      const wy = (o.y + o.py + Math.sin(time * 0.7 + o.i * 1.9) * 0.022 * bob) * half
      o.mesh.visible = Math.abs(o.x) < 1.38
      any ||= o.mesh.visible
      o.mesh.position.set(wx, wy, Math.sin(o.i * 2.3) * 0.9)
      o.mesh.scale.setScalar(o.s * size)
      o.mesh.rotation.set(
        o.turn[0] + Math.sin(time * 0.5 + o.i) * 0.16 * bob + o.spin,
        o.turn[1] + Math.sin(time * 0.38 + o.i * 2) * 0.34 * bob + o.spin * 1.4,
        o.turn[2] + Math.sin(time * 0.44 + o.i * 3) * 0.08 * bob,
      )
    }
    if (any || shown) renderer.render(scene, camera)
    shown = any
  }

  function frame(now) {
    const dt = Math.min(0.04, (now - last) / 1000)
    last = now
    time += dt
    render(dt, false)
  }

  function resize() {
    if (canvas.clientWidth !== width || canvas.clientHeight !== height) {
      width = canvas.clientWidth || 1
      height = canvas.clientHeight || 1
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }
    measure()
    if (still.matches) render(0, true)
  }

  const onScroll = () => still.matches && render(0, true)
  function start() {
    last = performance.now()
    renderer.setAnimationLoop(still.matches || document.hidden ? null : frame)
    if (still.matches) render(0, true)
  }

  resize()
  render(0, true)
  start()
  const watch = new ResizeObserver(resize)
  watch.observe(document.body)
  watch.observe(canvas)
  addEventListener('pointermove', onPointer, { passive: true })
  addEventListener('pointerdown', onPress, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)
  addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('visibilitychange', start)
  still.addEventListener('change', start)

  return {
    dispose() {
      renderer.setAnimationLoop(null)
      watch.disconnect()
      removeEventListener('pointermove', onPointer)
      removeEventListener('pointerdown', onPress)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', start)
      still.removeEventListener('change', start)
      scene.traverse((o) => o.geometry?.dispose())
      Object.values(foils).forEach((m) => m.dispose())
      environment.dispose()
      renderer.dispose()
    },
  }
}
