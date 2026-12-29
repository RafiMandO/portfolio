import { useEffect, useRef, useState } from 'react'
import { badges } from '../content.js'
import { useEarned, useLatest } from '../badges.js'

export default function Badges() {
  const earned = useEarned()
  const latest = useLatest()
  const box = useRef(null)
  const note = useRef(null)
  const [toast, setToast] = useState(null)
  const all = earned.length === badges.list.length

  useEffect(() => {
    if (!latest) return
    setToast(badges.list.find((b) => b.id === latest.id))
    // A popover, so that it also shows above an open pop-up such as the CV.
    const el = note.current
    el.showPopover?.()
    const timer = setTimeout(() => {
      setToast(null)
      el.hidePopover?.()
    }, 3800)
    return () => {
      clearTimeout(timer)
      el.hidePopover?.()
    }
  }, [latest])

  return (
    <>
      <button className="tool" aria-label={`Badges, ${earned.length} of ${badges.list.length} unlocked`} onClick={() => box.current.showModal()}>
        <i className="gem" />{earned.length}/{badges.list.length}
      </button>
      <div className="toast" ref={note} popover="manual" role="status">
        {toast && <><i className="gem" /><p><span>Badge unlocked</span><b>{toast.name}</b></p></>}
      </div>
      <dialog ref={box} className="popup badges" aria-labelledby="badges-title" onClick={(e) => e.target === box.current && box.current.close()}>
        <div>
          <h3 id="badges-title">{all ? badges.doneTitle : 'Badges'}</h3>
          <p>{all ? badges.doneText : badges.intro}</p>
          <ul>
            {badges.list.map((b) => {
              const got = earned.includes(b.id)
              return (
                <li key={b.id} data-got={got}>
                  <i className="gem" />
                  <p><b>{b.name}</b><span>{got ? b.done : b.hint}</span></p>
                </li>
              )
            })}
          </ul>
          <div className="actions">
            {all && <a className="btn" href="#contact" onClick={() => box.current.close()}>Contact me</a>}
            <button className="btn ghost" onClick={() => box.current.close()}>Close</button>
          </div>
        </div>
      </dialog>
    </>
  )
}
