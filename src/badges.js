import { useSyncExternalStore } from 'react'
import { badges } from './content.js'

// Badges the visitor has unlocked, remembered in their own browser only.
const known = badges.list.map((b) => b.id)
const listeners = new Set()
let earned = []
let latest = null
try {
  earned = JSON.parse(localStorage.getItem('badges') || '[]').filter((id) => known.includes(id))
} catch { /* storage is off: badges last until the page closes */ }

const tell = () => listeners.forEach((f) => f())
const listen = (f) => {
  listeners.add(f)
  return () => listeners.delete(f)
}

export function earn(id) {
  if (earned.includes(id)) return
  earned = [...earned, id]
  latest = { id }
  try { localStorage.setItem('badges', JSON.stringify(earned)) } catch { /* same as above */ }
  tell()
}

export const useEarned = () => useSyncExternalStore(listen, () => earned)
export const useLatest = () => useSyncExternalStore(listen, () => latest)
