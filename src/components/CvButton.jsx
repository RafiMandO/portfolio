import { me } from '../content.js'

export default function CvButton() {
  if (me.cvFile) return <a className="btn ghost" href={me.cvFile} download>Download CV</a>
  return <button className="btn ghost" disabled>CV coming soon</button>
}
