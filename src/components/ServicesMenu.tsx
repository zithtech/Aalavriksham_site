import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { servicePath, services } from '../content/site'
import { ServiceArt } from './ServiceArt'

type Props = { label: string; href: string; current: boolean; onNavigate: () => void }

/**
 * The Services link with its popup. Opens on mouse hover; the arrow button
 * opens it by keyboard or touch. On phones the list sits inside the main menu.
 */
export function ServicesMenu({ label, href, current, onNavigate }: Props) {
  const [open, setOpen] = useState(false)
  const group = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const timer = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (group.current!.contains(document.activeElement)) toggle.current!.focus()
      setOpen(false)
    }
    const outside = (e: Event) => {
      if (!group.current!.contains(e.target as Node)) setOpen(false)
    }
    addEventListener('keydown', key)
    addEventListener('pointerdown', outside)
    return () => {
      removeEventListener('keydown', key)
      removeEventListener('pointerdown', outside)
    }
  }, [open])

  // Short delays stop the popup flickering as the cursor passes over
  const hover = (next: boolean) => (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(next), next ? 70 : 180)
  }
  const blur = (e: FocusEvent) => {
    if (e.relatedTarget && !group.current!.contains(e.relatedTarget)) setOpen(false)
  }
  const navigate = () => {
    clearTimeout(timer.current)
    setOpen(false)
    onNavigate()
  }

  return (
    <div
      ref={group}
      className={open ? 'nav__group is-open' : 'nav__group'}
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onBlur={blur}
    >
      <Link to={href} aria-current={current ? 'location' : undefined} onClick={navigate}>
        {label}
      </Link>
      <button
        ref={toggle}
        type="button"
        className="nav__toggle"
        aria-label="Show all services"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={(e) => {
          // A mouse has already opened it by hovering
          if ((e.nativeEvent as globalThis.PointerEvent).pointerType !== 'mouse') setOpen(!open)
        }}
      >
        <svg viewBox="0 0 16 10" aria-hidden="true">
          <path d="M2 2l6 6 6-6" />
        </svg>
      </button>
      <ul id="services-menu" className="menu">
        {services.map((s) => (
          <li key={s.id}>
            <Link to={servicePath(s.id)} onClick={navigate}>
              <span className="menu__art">
                <ServiceArt id={s.id} small />
              </span>
              <span>
                <strong>{s.name}</strong>
                <span className="menu__text">{s.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
