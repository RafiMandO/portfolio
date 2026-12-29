import Lenis from 'lenis'

// Glides mouse-wheel steps into one smooth movement. Phones keep their own scrolling,
// and nothing glides for people who ask for less motion.
let lenis = null
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

export function startSmooth() {
  if (calm || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
  document.documentElement.style.scrollBehavior = 'auto'
  lenis = new Lenis({
    lerp: 0.11,
    autoRaf: true,
    anchors: true,
    allowNestedScroll: true,
    // The menu and the pop-ups hold the page still.
    prevent: () => document.documentElement.classList.contains('locked') || !!document.querySelector('dialog[open]'),
  })
}

// Moves the page to an element: its top to the top of the screen, or its end to the end.
export function goTo(el, block = 'start') {
  if (!lenis) return el.scrollIntoView({ block })
  const offset = block === 'end' ? el.offsetHeight - innerHeight : 0
  lenis.scrollTo(el.getBoundingClientRect().top + scrollY + offset, { duration: 1.1 })
}
