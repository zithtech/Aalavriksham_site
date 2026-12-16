import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

type Option<T> = { value: T; label: string; art?: ReactNode }
type Props<T> = { label: string; value: T; options: Option<T>[]; onChange: (value: T) => void }

const GAP = 10
const MARGIN = 12

/**
 * A dropdown that sits inside a sentence. Keyboard focus stays on the button
 * while the list is open, as it does with a browser's own select.
 */
export function Choice<T extends string>({ label, value, options, onChange }: Props<T>) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const selected = options.findIndex((o) => o.value === value)
  const [active, setActive] = useState(selected)
  const button = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLUListElement>(null)
  const typed = useRef({ text: '', at: 0 })

  // Keep the panel on screen: between the navbar and the phone call bar, and above the button if there is more room
  useLayoutEffect(() => {
    if (!open) return
    const place = () => {
      const el = panel.current!
      const box = button.current!.getBoundingClientRect()
      const page = document.documentElement.clientWidth
      const top = document.querySelector('.header')?.getBoundingClientRect().bottom ?? 0
      const bar = document.querySelector('.callbar')?.getBoundingClientRect()
      const bottom = bar?.height ? bar.top : innerHeight
      const below = bottom - box.bottom - GAP - MARGIN
      const above = box.top - top - GAP - MARGIN
      const up = el.scrollHeight > below && above > below
      const shift = Math.max(MARGIN - box.left, Math.min(0, page - MARGIN - el.offsetWidth - box.left))
      el.classList.toggle('is-above', up)
      el.style.left = `${shift}px`
      // When it has to scroll, end halfway through a row so it is clear there is more
      const room = Math.max(150, up ? above : below)
      const row = (el.firstElementChild as HTMLElement).offsetHeight
      const rows = Math.floor(room / row - 0.65) + 0.5
      el.style.maxHeight = `${el.scrollHeight > room ? 10 + rows * row : room}px`
    }
    place()
    const outside = (e: Event) => {
      if (!button.current!.parentElement!.contains(e.target as Node)) setOpen(false)
    }
    addEventListener('resize', place)
    addEventListener('pointerdown', outside)
    return () => {
      removeEventListener('resize', place)
      removeEventListener('pointerdown', outside)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const list = panel.current!
    const item = list.children[active] as HTMLElement | undefined
    if (!item) return
    if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop - 10
    const end = item.offsetTop + item.offsetHeight
    if (end > list.scrollTop + list.clientHeight) list.scrollTop = end - list.clientHeight + 10
  }, [open, active])

  const show = () => {
    setActive(selected)
    setOpen(true)
    button.current!.focus() // Safari does not focus a clicked button
  }
  const choose = (index: number) => {
    onChange(options[index].value)
    setOpen(false)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    const last = options.length - 1
    if (e.key === 'Tab') {
      if (open) choose(active)
      return
    }
    if (e.key === 'Escape') {
      if (open) e.preventDefault()
      setOpen(false)
      return
    }
    const typing = e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey
    if (!typing && !['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' '].includes(e.key)) return
    e.preventDefault()

    if (typing) {
      const { text, at } = typed.current
      const search = (e.timeStamp - at < 700 ? text : '') + e.key.toLowerCase()
      typed.current = { text: search, at: e.timeStamp }
      const hit = options.findIndex((o) => o.label.toLowerCase().startsWith(search))
      if (!open) show()
      if (hit >= 0) setActive(hit)
    } else if (!open) show()
    else if (e.key === 'Enter' || e.key === ' ') choose(active)
    else if (e.key === 'ArrowDown') setActive(Math.min(last, active + 1))
    else if (e.key === 'ArrowUp') setActive(Math.max(0, active - 1))
    else setActive(e.key === 'Home' ? 0 : last)
  }

  return (
    <span className={open ? 'choice is-open' : 'choice'}>
      <button
        ref={button}
        type="button"
        role="combobox"
        className="choice__button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
      >
        <span>{options[selected].label}</span>
        <svg viewBox="0 0 16 10" aria-hidden="true">
          <path d="M2 2l6 6 6-6" />
        </svg>
      </button>
      {open && (
        <ul ref={panel} id={id} role="listbox" aria-label={label} className="choice__list">
          {options.map((o, i) => (
            <li
              key={o.value}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === selected}
              className={i === active ? 'is-active' : undefined}
              // Keeps focus on the button, so the list does not close before the click
              onMouseDown={(e) => e.preventDefault()}
              onPointerMove={() => setActive(i)}
              onClick={() => choose(i)}
            >
              {o.art && <span className="choice__art">{o.art}</span>}
              <span className="choice__label">{o.label}</span>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 10.5l4 4 8-9" />
              </svg>
            </li>
          ))}
        </ul>
      )}
    </span>
  )
}
