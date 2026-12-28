import * as THREE from 'three'

// Signs from code, drawn as strokes. Each stroke is a list of points on a small grid.
const signs = {
  open: [[[0.66, 1.34], [0.14, 1.2], [0.06, 0.6], [0, 0.26], [-0.58, 0], [0, -0.26], [0.06, -0.6], [0.14, -1.2], [0.66, -1.34]]],
  close: [[[-0.66, 1.34], [-0.14, 1.2], [-0.06, 0.6], [0, 0.26], [0.58, 0], [0, -0.26], [-0.06, -0.6], [-0.14, -1.2], [-0.66, -1.34]]],
  hash: [[[-0.36, 1.1], [-0.56, -1.1]], [[0.56, 1.1], [0.36, -1.1]], [[-1.12, 0.45], [1.12, 0.45]], [[-1.12, -0.45], [1.12, -0.45]]],
  semicolon: [[[0, 0.8], [0, 0.81]], [[0.06, -0.35], [0.08, -0.6], [-0.22, -1.05]]],
  less: [[[0.6, 0.85], [-0.55, 0], [0.6, -0.85]]],
  slash: [[[0.42, 1.15], [-0.42, -1.15]]],
  plus: [[[0, 0.85], [0, -0.85]], [[-0.85, 0], [0.85, 0]]],
  star: [[[0, 0.9], [0, -0.9]], [[-0.78, 0.45], [0.78, -0.45]], [[-0.78, -0.45], [0.78, 0.45]]],
}

// Turns the strokes into one smooth, puffy skin. Distances to all the strokes are
// blended, so bends and crossings melt together instead of cutting into each other.
function inflate(strokes, fat) {
  const lines = []
  for (const stroke of strokes) {
    const curve = new THREE.CatmullRomCurve3(stroke.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'catmullrom', 0.5)
    const points = stroke.length === 2 ? curve.getPoints(1) : curve.getPoints(20)
    for (let i = 1; i < points.length; i++) lines.push([points[i - 1].x, points[i - 1].y, points[i].x - points[i - 1].x, points[i].y - points[i - 1].y])
  }
  const blend = 0.08
  const far = (x, y, z) => {
    let sum = 0
    for (const [ax, ay, bx, by] of lines) {
      const t = Math.min(1, Math.max(0, ((x - ax) * bx + (y - ay) * by) / (bx * bx + by * by || 1)))
      sum += Math.exp(-Math.hypot(x - ax - bx * t, y - ay - by * t, z) / blend)
    }
    return -blend * Math.log(sum + 1e-30) - fat
  }

  const step = 0.07
  const edge = fat + 0.35
  const xs = strokes.flat().map((q) => q[0])
  const ys = strokes.flat().map((q) => q[1])
  const low = [Math.min(...xs) - edge, Math.min(...ys) - edge, -edge]
  const count = [Math.max(...xs) + edge, Math.max(...ys) + edge, edge].map((v, i) => Math.ceil((v - low[i]) / step) + 1)
  const [nx, ny, nz] = count
  const at = (i, j, k) => i + nx * (j + ny * k)
  const field = new Float32Array(nx * ny * nz)
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    field[at(i, j, k)] = far(low[0] + i * step, low[1] + j * step, low[2] + k * step)
  }

  // Surface nets: one point in every cell that the skin passes through.
  const position = []
  const normal = []
  const index = []
  const cell = new Int32Array(field.length).fill(-1)
  const h = 0.01
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let inside = 0
    for (let c = 0; c < 8; c++) if (field[at(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))] < 0) inside++
    if (!inside || inside === 8) continue
    const p = [low[0] + (i + 0.5) * step, low[1] + (j + 0.5) * step, low[2] + (k + 0.5) * step]
    let n
    for (let pass = 0; pass < 4; pass++) {
      n = [
        far(p[0] + h, p[1], p[2]) - far(p[0] - h, p[1], p[2]),
        far(p[0], p[1] + h, p[2]) - far(p[0], p[1] - h, p[2]),
        far(p[0], p[1], p[2] + h) - far(p[0], p[1], p[2] - h),
      ]
      const size = Math.hypot(...n) || 1
      n = n.map((v) => v / size)
      const d = Math.min(step, Math.max(-step, far(...p)))
      n.forEach((v, q) => { p[q] -= v * d })
    }
    cell[at(i, j, k)] = position.length / 3
    position.push(...p)
    normal.push(...n)
  }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const here = field[at(i, j, k)] < 0
    for (const [next, u, v] of [[at(i + 1, j, k), nx, nx * ny], [at(i, j + 1, k), nx * ny, 1], [at(i, j, k + 1), 1, nx]]) {
      if (here === field[next] < 0) continue
      const o = at(i, j, k)
      const quad = [cell[o], cell[o - u], cell[o - u - v], cell[o - v]]
      if (!here) quad.reverse()
      index.push(quad[0], quad[1], quad[2], quad[0], quad[2], quad[3])
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3))
  g.setIndex(index)
  return g
}

export const buildSign = (name, material, fat) => new THREE.Mesh(inflate(signs[name], fat), material)

// Large lights around the objects. Shiny foil shows them as reflections.
export function studio(renderer) {
  const room = new THREE.Scene()
  const light = (color, power, size, position) => {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(...size),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power) }),
    )
    m.position.set(...position)
    m.lookAt(0, 0, 0)
    room.add(m)
  }
  light('#ffffff', 9, [7, 2.6, 0.2], [1, 8, 4])
  light('#ffffff', 5, [1.1, 9, 0.2], [-8, 1, 4])
  light('#8a5cf0', 7, [6, 8, 0.2], [9, -1, 2])
  light('#4c1fa8', 7, [12, 4, 0.2], [0, -8, 3])
  light('#ffffff', 2.4, [3, 3, 0.2], [3, 1, 10])
  // A dim violet wall behind it all, so dark foil never disappears on black.
  room.background = new THREE.Color('#4a1f86')
  light('#ffffff', 4, [0.8, 8, 0.2], [6, 2, 7])
  const pmrem = new THREE.PMREMGenerator(renderer)
  const map = pmrem.fromScene(room, 0.02).texture
  pmrem.dispose()
  room.traverse((o) => { o.geometry?.dispose(); o.material?.dispose() })
  return map
}
