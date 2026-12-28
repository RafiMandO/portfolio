import Backdrop from './components/Backdrop.jsx'
import Intro from './components/Intro.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Statement from './components/Statement.jsx'
import StickerWall from './components/StickerWall.jsx'
import Projects from './components/Projects.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Intro />
      <Backdrop />
      <Nav />
      <main>
        <Hero />
        <Statement />
        <StickerWall />
        <Projects />
        <Education />
        <Contact />
      </main>
    </>
  )
}
