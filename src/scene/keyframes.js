// One pose of the reactor core per page section. The scene blends between them on scroll.
//   dist   camera distance          ox, oy  where the core sits, as a share of the screen
//   shell  how far the halves split rings   0 gyroscope, 1 flat and spread
//   gate   rings lined up as a tunnel       mods  how far the three modules undock
//   rx, ry turn of the whole core   glow    strength of the energy core
//   dim    opacity of the scene (0 also pauses it)
const wide = {
  hero:      { dist: 9.4, ox: 0.27, oy: -0.06, shell: 0.1, rings: 0, gate: 0, mods: 0, rx: 0.2, ry: 0, glow: 1, dim: 0.9 },
  statement: { dist: 13, ox: 0.3, oy: 0, shell: 1, rings: 1, gate: 0, mods: 1, rx: 0.3, ry: 1.4, glow: 1, dim: 0.22 },
  skills:    { dist: 7, ox: 0, oy: 0, shell: 1.6, rings: 1, gate: 0, mods: 1, rx: 0.9, ry: 2.8, glow: 0.6, dim: 0 },
  projects:  { dist: 7, ox: 0, oy: 0, shell: 1.6, rings: 1, gate: 0.4, mods: 1, rx: 1.1, ry: 4, glow: 0.5, dim: 0 },
  education: { dist: 14, ox: 0.25, oy: 0, shell: 1.5, rings: 0.1, gate: 1, mods: 0, rx: 1.36, ry: 5.4, glow: 0.8, dim: 0.8 },
  contact:   { dist: 9, ox: 0.2, oy: 0.12, shell: 0.12, rings: 0, gate: 0, mods: 0, rx: 0.12, ry: 6.8, glow: 1.3, dim: 0.55 },
}

const tall = {
  hero:      { ...wide.hero, dist: 15, ox: 0.06, oy: 0.08 },
  statement: { ...wide.statement, dist: 20, ox: 0, dim: 0.12 },
  skills:    wide.skills,
  projects:  wide.projects,
  education: { ...wide.education, dist: 20, ox: 0, oy: 0.1, dim: 0.5 },
  contact:   { ...wide.contact, dist: 18, ox: 0, oy: 0, dim: 0.25 },
}

export const poseSet = (aspect) => (aspect < 1 ? tall : wide)
