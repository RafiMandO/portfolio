import { useEffect, useRef, useState } from 'react'
import { about, contact, education, featured, me, projects, skills, socials, terminal, win } from '../content.js'
import { earn } from '../badges.js'
import { mailLink } from '../mail.js'
import { goTo } from '../smooth.js'

const places = ['about', 'skills', 'projects', 'education', 'gaming', 'contact']

// Each command returns lines: text, or { text, ...link } for a link.
const commands = {
  help: () => [
    'about, skills, projects, education, gaming',
    'contact, cv, github, hire',
    'go <section>   jump there, for example: go projects',
    'clear, exit',
  ],
  about: () => [`${me.name}, ${me.location}`, about],
  skills: () => skills.groups.map((g) => `${g.name}: ${g.items.join(', ')}`),
  projects: () => [
    `${featured.name} (${featured.stack.join(', ')})`,
    { text: 'See its code on GitHub', href: featured.repo },
    `${projects.heading}: ${projects.list.map((p) => p.name).join(', ')}`,
  ],
  education: () => education.rows.map(([k, v]) => `${k}: ${v}`),
  gaming: () => [win.text],
  contact: () => [{ text: me.email, ...mailLink(contact.mailSubject) }],
  cv: () => [{ text: 'Open my CV as a PDF', href: me.cvFile, target: '_blank', rel: 'noopener' }],
  github: () => [{ text: socials[0].url, href: socials[0].url }],
  hire: () => [...terminal.hire, { text: `Write to ${me.email}`, ...mailLink(contact.mailSubject) }],
}
const same = { ls: 'projects', whoami: 'about', email: 'contact', '?': 'help', 'sudo hire ahsan': 'hire', 'hire me': 'hire', 'hire ahsan': 'hire' }

export default function Terminal() {
  const box = useRef(null)
  const log = useRef(null)
  const input = useRef(null)
  const [lines, setLines] = useState([])
  const past = useRef({ list: [], at: 0 })

  useEffect(() => { log.current.scrollTop = log.current.scrollHeight }, [lines])

  function open() {
    box.current.showModal()
    input.current.focus()
  }

  function run(raw) {
    const typed = raw.trim()
    if (!typed) return
    past.current.list.push(typed)
    past.current.at = past.current.list.length
    let text = typed.toLowerCase().replace(/\s+/g, ' ')
    text = Object.hasOwn(same, text) ? same[text] : text
    const [first, target] = text.split(' ')
    if (text === 'clear') return setLines([])
    if (text === 'exit') return box.current.close()
    if (first === 'go' && places.includes(target)) {
      earn('terminal')
      box.current.close()
      goTo(document.getElementById(target))
      return
    }
    let answer
    if (first === 'go') answer = [`Choose one of: ${places.join(', ')}`]
    else if (Object.hasOwn(commands, text)) {
      answer = commands[text]()
      earn('terminal')
    } else answer = [`"${typed}" is not a command here. Type help to see the list.`]
    setLines((old) => [...old, { ask: typed }, ...answer.map((x) => (typeof x === 'string' ? { text: x } : x))].slice(-120))
  }

  function submit(e) {
    e.preventDefault()
    run(input.current.value)
    input.current.value = ''
  }

  // Up and down bring back earlier commands.
  function keys(e) {
    const step = { ArrowUp: -1, ArrowDown: 1 }[e.key]
    if (!step) return
    e.preventDefault()
    const p = past.current
    p.at = Math.min(p.list.length, Math.max(0, p.at + step))
    input.current.value = p.list[p.at] || ''
  }

  return (
    <>
      <button className="tool" aria-label="Open the terminal" onClick={open}>&gt;_</button>
      <dialog ref={box} className="popup term" aria-label="Terminal" onClick={(e) => e.target === box.current && box.current.close()}>
        <div>
          <header>
            <p>{terminal.title}</p>
            <button className="btn ghost" onClick={() => box.current.close()}>Close</button>
          </header>
          <div className="log" ref={log} role="log" tabIndex="0" aria-label="Answers">
            <p>{terminal.hello}</p>
            {lines.map(({ ask, text, ...link }, i) => (
              ask ? <p key={i} className="ask">{ask}</p>
                : <p key={i}>{link.href ? <a {...link}>{text}</a> : text}</p>
            ))}
          </div>
          <form onSubmit={submit}>
            <label htmlFor="command">&gt;<span className="sr">Command</span></label>
            <input id="command" ref={input} onKeyDown={keys} autoComplete="off" autoCapitalize="none" spellCheck="false" enterKeyHint="go" placeholder="Type a command" />
          </form>
          <div className="quick">
            {terminal.quick.map((c) => <button key={c} type="button" onClick={() => run(c)}>{c}</button>)}
          </div>
        </div>
      </dialog>
    </>
  )
}
