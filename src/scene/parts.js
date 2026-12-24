import * as THREE from 'three'

const metal = (color, roughness = 0.36) =>
  new THREE.MeshStandardMaterial({ color, metalness: 0.92, roughness, flatShading: true })
const light = (power) => new THREE.MeshBasicMaterial({ color: new THREE.Color('#5a35e0').multiplyScalar(power) })

// Small repeatable random numbers, so the core looks the same on every visit.
export function seeded(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}

// Soft boxes for the metal to reflect.
export function studio(renderer) {
  const room = new THREE.Scene()
  const box = (color, power, size, position) => {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(...size),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power) }),
    )
    m.position.set(...position)
    room.add(m)
  }
  box('#d9d4ff', 7, [7, 0.3, 3], [2, 8, 2])
  box('#6430CC', 9, [0.4, 8, 3], [-9, 1, -2])
  box('#351577', 8, [8, 4, 0.3], [2, -5, -9])
  box('#b9b2e6', 2.5, [0.3, 5, 1.2], [9, 1, 4])
  const pmrem = new THREE.PMREMGenerator(renderer)
  const map = pmrem.fromScene(room, 0.03).texture
  pmrem.dispose()
  return map
}

// Hexagon plates laid over a sphere, in two halves with a gap at the equator.
export function buildShell(detail) {
  const R = 1.62
  const seen = new Map()
  const p = new THREE.IcosahedronGeometry(1, detail).attributes.position
  for (let i = 0; i < p.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(p, i)
    seen.set(v.toArray().map((x) => Math.round(x * 500)).join(), v)
  }
  const points = [...seen.values()]
  const random = seeded(7)
  const up = new THREE.Vector3(0, 1, 0)
  const plates = []

  for (const n of points) {
    if (Math.abs(n.y) < 0.09) continue
    let near = null
    let best = 9
    for (const o of points) {
      const d = o === n ? 9 : o.distanceToSquared(n)
      if (d < best) { best = d; near = o }
    }
    // Turn the plate so that a flat side faces its closest neighbour.
    const toNear = near.clone().sub(n).projectOnPlane(n).normalize().applyAxisAngle(n, Math.PI / 6)
    const q = new THREE.Quaternion().setFromUnitVectors(up, n)
    const corner = new THREE.Vector3(0, 0, 1).applyQuaternion(q)
    const angle = Math.atan2(corner.clone().cross(toNear).dot(n), corner.dot(toNear))
    q.premultiply(new THREE.Quaternion().setFromAxisAngle(n, angle))
    const high = random()
    plates.push({
      n, q,
      size: (Math.sqrt(best) / Math.sqrt(3)) * R * 0.97,
      height: high > 0.86 ? 0.07 : high < 0.12 ? -0.07 : (high - 0.5) * 0.03,
      drift: 0.25 + random() * 0.75,
      spin: (random() - 0.5) * 2,
    })
  }

  const profile = [[0, 0.09], [0.5, 0.09], [0.56, 0.04], [0.84, 0.04], [1, -0.03], [0.96, -0.3], [0, -0.3]]
  const plate = new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), 6)
  const mesh = new THREE.InstancedMesh(plate, metal('#4b4658', 0.34), plates.length)
  mesh.frustumCulled = false
  const tone = new THREE.Color()
  plates.forEach((_, i) => mesh.setColorAt(i, tone.setScalar(0.45 + random() * 0.6)))
  return { mesh, plates, R }
}

// A machined ring: bevelled band, blocks around it and one thin light line.
export function buildRing(radius, width, blocks, seed) {
  const g = new THREE.Group()
  const w = width / 2
  const t = 0.06
  const band = [[-w, -t * 0.4], [-w * 0.7, -t], [w * 0.7, -t], [w, -t * 0.4], [w, t * 0.4], [w * 0.7, t], [-w * 0.7, t], [-w, t * 0.4], [-w, -t * 0.4]]
  g.add(new THREE.Mesh(new THREE.LatheGeometry(band.map(([x, y]) => new THREE.Vector2(radius + x, y)), 120), metal('#3a3548', 0.3)))

  const random = seeded(seed)
  const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), metal('#58526a', 0.42), blocks)
  const o = new THREE.Object3D()
  for (let i = 0; i < blocks; i++) {
    const a = (i / blocks) * Math.PI * 2
    const tall = random() > 0.8 ? 0.2 : 0.14
    o.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius)
    o.rotation.y = -a
    o.scale.set(width * (0.35 + random() * 0.4), tall, ((Math.PI * 2 * radius) / blocks) * (0.3 + random() * 0.5))
    o.updateMatrix()
    m.setMatrixAt(i, o.matrix)
  }
  m.frustumCulled = false
  g.add(m)

  // The light line runs in three arcs, not a full circle.
  for (let i = 0; i < 3; i++) {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(radius + w + 0.005, 0.011, 6, 60, 0.9 + random() * 0.6), light(1.7))
    arc.rotation.set(Math.PI / 2, 0, i * 2.1 + random())
    g.add(arc)
  }
  return g
}

// One of the three project modules: a small docked ship section.
export function buildModule(kind) {
  const g = new THREE.Group()
  const add = (geometry, material, x = 0, y = 0, z = 0, rz = 0) => {
    const m = new THREE.Mesh(geometry, material)
    m.position.set(x, y, z)
    m.rotation.z = rz
    g.add(m)
    return m
  }
  const hull = metal('#4b4658', 0.32)
  const dark = metal('#27232f', 0.45)
  add(new THREE.CylinderGeometry(0.2, 0.2, 0.75, 6), hull, 0, 0, 0, Math.PI / 2)
  add(new THREE.CylinderGeometry(0.26, 0.26, 0.12, 6), dark, -0.2, 0, 0, Math.PI / 2)
  add(new THREE.CylinderGeometry(0.26, 0.26, 0.12, 6), dark, 0.2, 0, 0, Math.PI / 2)
  add(new THREE.CylinderGeometry(0.1, 0.17, 0.2, 6), dark, -0.46, 0, 0, Math.PI / 2)
  add(new THREE.CylinderGeometry(0.262, 0.262, 0.018, 6), light(1.7), 0, 0, 0, Math.PI / 2)
  if (kind === 0) {
    for (const s of [-1, 1]) {
      add(new THREE.BoxGeometry(0.4, 0.02, 0.62), hull, 0, 0, s * 0.62)
      add(new THREE.BoxGeometry(0.03, 0.03, 0.3), dark, 0, 0, s * 0.3)
    }
  } else if (kind === 1) {
    add(new THREE.TorusGeometry(0.46, 0.045, 6, 6), hull).rotation.y = Math.PI / 2
    for (let i = 0; i < 3; i++) add(new THREE.BoxGeometry(0.03, 0.92, 0.03), dark).rotation.x = (i * Math.PI) / 3
  } else {
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4
      add(new THREE.CylinderGeometry(0.075, 0.075, 0.5, 6), hull, 0.05, Math.cos(a) * 0.33, Math.sin(a) * 0.33, Math.PI / 2)
    }
  }
  return g
}

const vertex = `
varying vec3 vP; varying vec3 vN; varying vec3 vV;
void main() {
  vP = position; vN = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`
const fragment = `
uniform float time, power; uniform vec3 low, high;
varying vec3 vP; varying vec3 vN; varying vec3 vV;
float hash(vec3 p) { p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
void main() {
  vec3 p = vP * 5.0 + vec3(0.0, time * 0.35, 0.0);
  float n = noise(p + 2.0 * noise(p * 0.7 - time * 0.2)) * 0.65 + noise(p * 2.6) * 0.35;
  float veins = pow(1.0 - abs(n * 2.0 - 1.0), 5.0);
  float face = max(dot(vN, vV), 0.0);
  vec3 c = mix(low, high, veins) * (0.5 + veins * 2.6) + high * pow(1.0 - face, 2.5) * 1.1;
  gl_FragColor = vec4(c * power, 1.0);
}`

export function buildEnergy() {
  const uniforms = {
    time: { value: 0 }, power: { value: 1 },
    low: { value: new THREE.Color('#190A3A') }, high: { value: new THREE.Color('#8A5CF0') },
  }
  const g = new THREE.Group()
  g.add(new THREE.Mesh(new THREE.SphereGeometry(0.6, 48, 32), new THREE.ShaderMaterial({ uniforms, vertexShader: vertex, fragmentShader: fragment })))
  const cage = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.86, 1)),
    new THREE.LineBasicMaterial({ color: '#6430CC', transparent: true, opacity: 0.55 }),
  )
  g.add(cage)

  // Soft halo, drawn once on a small canvas.
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const x = c.getContext('2d')
  const fade = x.createRadialGradient(64, 64, 0, 64, 64, 64)
  fade.addColorStop(0, 'rgba(110,60,220,.75)')
  fade.addColorStop(0.3, 'rgba(76,31,168,.3)')
  fade.addColorStop(1, 'rgba(25,10,58,0)')
  x.fillStyle = fade
  x.fillRect(0, 0, 128, 128)
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({
    map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true,
  }))
  g.add(halo)
  return { group: g, uniforms, cage, halo }
}

export function buildDust(count) {
  const random = seeded(21)
  const a = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const r = 3 + random() * 11
    const t = random() * Math.PI * 2
    const y = random() * 2 - 1
    const s = Math.sqrt(1 - y * y)
    a.set([Math.cos(t) * s * r, y * r, Math.sin(t) * s * r], i * 3)
  }
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(a, 3))
  return new THREE.Points(g, new THREE.PointsMaterial({ color: '#8d86a8', size: 0.022, transparent: true, opacity: 0.6, depthWrite: false }))
}
