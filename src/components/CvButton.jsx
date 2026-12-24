import { useState } from 'react'
import { me } from '../content.js'
import CvDialog from './CvDialog.jsx'

export default function CvButton() {
  const [open, setOpen] = useState(false)
  if (!me.cvFile) return <button className="btn ghost" disabled>CV coming soon</button>
  return (
    <>
      <button className="btn ghost" onClick={() => setOpen(true)}>CV</button>
      <CvDialog open={open} onClose={() => setOpen(false)} />
    </>
  )
}
