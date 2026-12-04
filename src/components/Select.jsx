import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

// Themed dropdown that still submits and validates like a native form field
export default function Select({ label, name, options }) {
  const id = useId()
  const box = useRef(null)
  const button = useRef(null)
  const list = useRef(null)
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  const [cursor, setCursor] = useState(0)

  useEffect(() => {
    if (!open) return
    const outside = (e) => { if (!box.current.contains(e.target)) setOpen(false) }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])

  useEffect(() => {
    if (open) list.current.children[cursor]?.scrollIntoView({ block: 'nearest' })
  }, [open, cursor])

  const show = () => { setCursor(Math.max(options.indexOf(value), 0)); setOpen(true) }
  const pick = (option) => { setValue(option); setOpen(false); button.current.focus() }

  const onKeyDown = (e) => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); show() }
      return
    }
    const moves = { ArrowDown: cursor + 1, ArrowUp: cursor - 1, Home: 0, End: options.length - 1 }
    if (e.key in moves) {
      e.preventDefault()
      setCursor((moves[e.key] + options.length) % options.length)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      pick(options[cursor])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      setOpen(false)
    } else if (e.key === 'Tab') {
      setOpen(false)
    }
  }

  return (
    <div className={`field dd ${open ? 'is-open' : ''}`} ref={box}>
      <span id={`${id}-label`}>{label}</span>
      <div className="dd-wrap">
        <button type="button" ref={button} className={`dd-button ${value ? '' : 'is-empty'}`} role="combobox"
          aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-list`}
          aria-labelledby={`${id}-label ${id}-value`} aria-activedescendant={open ? `${id}-${cursor}` : undefined}
          onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKeyDown}>
          <span id={`${id}-value`}>{value || 'Select'}</span><ChevronDown size={19} />
        </button>
        <input className="dd-value" name={name} value={value} onChange={() => {}} required tabIndex={-1} aria-hidden="true" onFocus={() => button.current.focus()} />
        <ul className="dd-list" id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} ref={list}>
          {options.map((o, i) => (
            <li key={o} id={`${id}-${i}`} role="option" aria-selected={o === value} className={i === cursor ? 'is-cursor' : ''}
              onPointerEnter={() => setCursor(i)} onClick={() => pick(o)}>
              <span>{o}</span>{o === value && <Check size={17} />}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
