import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { buildDust, buildEnergy, buildModule, buildRing, buildShell, studio } from './parts.js'
import { poseSet } from './keyframes.js'

const { lerp, clamp, smoothstep } = THREE.MathUtils

export function createCore(canvas) {
  const lite = matchMedia('(max-width: 800px), (pointer: coarse)').matches
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: lite, powerPreference: 'high-performance' })
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.setClearColor(0x000000)

  const scene = new THREE.Scene()
  const environment = studio(renderer)
  scene.environment = environment
  scene.environmentIntensity = 0.75
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80)
  const key = new THREE.DirectionalLight('#cfc8ff', 1.5)
  key.position.set(4, 6, 5)
  const inner = new THREE.PointLight('#6430CC', 30, 9, 1.8)
  scene.add(key, inner)

  const core = new THREE.Group()
  scene.add(core)
  const shell = buildShell(lite ? 3 : 5)
  const energy = buildEnergy()
  const rings = [buildRing(2.02, 0.2, 48, 3), buildRing(2.34, 0.15, 72, 5), buildRing(2.66, 0.24, 40, 9)]
  const modules = [0, 1, 2].map(buildModule)
  const dust = buildDust(lite ? 260 : 700)
  core.add(shell.mesh, energy.group, ...rings, ...modules)
  scene.add(dust)

  let composer = null
  let bloom = null
  if (!lite) {
    composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }))
    bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.42, 0.55, 0.75)
    composer.addPass(new RenderPass(scene, camera))
    composer.addPass(bloom)
    composer.addPass(new OutputPass())
  }

  // ---- page scroll to pose ----
  let poses = poseSet(1)
  let stops = []
  let width = 1
  let height = 1
  const pose = { ...poses.hero }

  function measure() {
    stops = [...document.querySelectorAll('[data-scene]')].map((el) => {
      const r = el.getBoundingClientRect()
      const top = r.top + scrollY
      // Sections taller than the screen hold their pose while you read them.
      const spare = Math.max(0, r.height - height)
      return { name: el.dataset.scene, from: top + spare * 0.12, to: top + spare * 0.88 }
    })
  }

  function target() {
    const y = scrollY
    let i = 0
    while (i < stops.length - 1 && y >= stops[i + 1].from) i++
    const a = stops[i]
    const b = stops[i + 1]
    if (!a) return poses.hero
    if (!b || y <= a.to) return poses[a.name]
    const t = smoothstep((y - a.to) / Math.max(1, b.from - a.to), 0, 1)
    const out = {}
    for (const k in pose) out[k] = lerp(poses[a.name][k], poses[b.name][k], t)
    return out
  }

  function resize() {
    // clientHeight ignores the address bar sliding in and out on phones.
    if (canvas.clientWidth !== width || canvas.clientHeight !== height) {
      width = canvas.clientWidth || 1
      height = canvas.clientHeight || 1
      const ratio = Math.min(devicePixelRatio, lite ? 1.5 : 1.75)
      renderer.setPixelRatio(ratio)
      renderer.setSize(width, height, false)
      composer?.setPixelRatio(ratio)
      composer?.setSize(width, height)
      camera.aspect = width / height
      poses = poseSet(camera.aspect)
    }
    measure()
    if (still.matches) snap()
  }

  // ---- pointer ----
  const pointer = new THREE.Vector2(9, 9)
  const look = new THREE.Vector2()
  const ray = new THREE.Raycaster()
  const ball = new THREE.Sphere(new THREE.Vector3(), shell.R)
  const touched = new THREE.Vector3(0, 9, 0)
  const onPointer = (e) => {
    if (e.pointerType === 'mouse') pointer.set((e.clientX / width) * 2 - 1, 1 - (e.clientY / height) * 2)
  }

  // ---- drawing ----
  const dummy = new THREE.Object3D()
  const turn = new THREE.Quaternion()
  const spot = new THREE.Vector3()
  const lifts = new Float32Array(shell.plates.length)

  function drawShell(t, dt) {
    const open = pose.shell
    const closed = clamp(1 - open * 3, 0, 1)
    shell.plates.forEach((p, i) => {
      const near = clamp(1 - p.n.distanceTo(touched) / 0.55, 0, 1)
      lifts[i] += (near * near * 0.3 * closed - lifts[i]) * Math.min(1, dt * 7)
      const wave = Math.max(0, Math.sin(p.n.y * 5 + p.n.x * 2 - t * 0.9)) ** 8 * 0.05 * closed
      const out = shell.R + p.height + lifts[i] + wave + open * p.drift * 0.55
      dummy.position.copy(p.n).multiplyScalar(out)
      dummy.position.y += Math.sign(p.n.y) * open * 1.55
      turn.setFromAxisAngle(p.n, p.spin * open * 0.5)
      dummy.quaternion.copy(p.q).premultiply(turn)
      dummy.scale.setScalar(p.size)
      dummy.updateMatrix()
      shell.mesh.setMatrixAt(i, dummy.matrix)
    })
    shell.mesh.instanceMatrix.needsUpdate = true
  }

  const tilt = [[0.5, 0.15], [-0.72, 0.5], [0.12, -0.42]]
  function drawRings(t) {
    rings.forEach((r, i) => {
      const loose = (1 - pose.rings) * (1 - pose.gate)
      r.rotation.set(tilt[i][0] * loose, t * (0.09 - i * 0.05), tilt[i][1] * loose, 'XZY')
      r.position.y = (i - 1) * 1.7 * pose.gate
      r.scale.setScalar(1 + pose.rings * (0.06 + i * 0.12))
    })
    modules.forEach((m, i) => {
      const a = (i / 3) * Math.PI * 2 + 0.5 + t * 0.05
      const r = 2.9 + pose.mods * 1.5
      m.visible = pose.mods > 0.02
      m.position.set(Math.cos(a) * r, Math.sin(t * 0.5 + i * 2) * 0.12, Math.sin(a) * r)
      m.rotation.set(t * 0.12 + i, -a, 0)
      m.scale.setScalar(clamp(pose.mods * 1.6, 0, 1) * 1.15)
    })
  }

  function render(t, dt) {
    canvas.style.opacity = pose.dim.toFixed(3)
    if (pose.dim < 0.02) return
    const portrait = width < height
    core.rotation.set(pose.rx + look.y * 0.12, pose.ry + t * 0.06 + look.x * 0.2, portrait ? 0.06 : 0.16 * (1 - pose.gate))
    camera.position.set(0, 0, pose.dist)
    camera.updateMatrixWorld()
    camera.setViewOffset(width, height, -pose.ox * width, -pose.oy * height, width, height)
    dust.rotation.y = t * 0.008 + pose.ry * 0.12
    core.updateMatrixWorld()

    ray.setFromCamera(pointer, camera)
    const hit = pointer.x < 2 && ray.ray.intersectSphere(ball, spot)
    if (hit) touched.copy(core.worldToLocal(spot)).normalize()
    else touched.set(0, 9, 0)

    drawShell(t, dt)
    drawRings(t)
    const pulse = 1 + Math.sin(t * 1.3) * 0.08
    energy.uniforms.time.value = t
    energy.uniforms.power.value = pose.glow * pulse
    energy.cage.rotation.set(t * 0.15, -t * 0.2, 0)
    energy.halo.scale.setScalar(3.6 * pose.glow * pulse)
    inner.intensity = 34 * pose.glow * pulse
    if (composer) composer.render()
    else renderer.render(scene, camera)
  }

  let last = performance.now()
  let time = 0
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    time += dt
    const goal = target()
    const ease = 1 - Math.exp(-dt * 5)
    for (const k in pose) pose[k] = lerp(pose[k], goal[k], ease)
    if (pointer.x < 2) look.lerp(pointer, ease * 0.5)
    render(time, dt)
  }

  // With reduced motion the core is redrawn only on scroll, straight in its pose.
  function snap() {
    Object.assign(pose, target())
    render(time, 1)
  }

  const onScroll = () => still.matches && snap()
  function start() {
    last = performance.now()
    renderer.setAnimationLoop(still.matches || document.hidden ? null : frame)
    if (still.matches) snap()
  }

  resize()
  Object.assign(pose, target())
  start()
  const watch = new ResizeObserver(resize)
  watch.observe(document.body)
  watch.observe(canvas)
  addEventListener('pointermove', onPointer, { passive: true })
  addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('visibilitychange', start)
  still.addEventListener('change', start)

  if (import.meta.env.DEV) {
    // For checking single frames by hand from the console.
    window.core = { stop: () => renderer.setAnimationLoop(null), snap: (t = 2) => { time = t; measure(); snap() } }
  }

  return {
    dispose() {
      renderer.setAnimationLoop(null)
      watch.disconnect()
      removeEventListener('pointermove', onPointer)
      removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', start)
      still.removeEventListener('change', start)
      scene.traverse((o) => {
        o.geometry?.dispose()
        o.material?.map?.dispose()
        o.material?.dispose()
      })
      environment.dispose()
      composer?.dispose()
      bloom?.dispose()
      renderer.dispose()
    },
  }
}
