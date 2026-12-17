import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type PointerEvent } from 'react'
import { Link, useLocation } from 'react-router'
import { serviceDetails } from '../content/serviceDetails'
import { servicePath, services, type ServiceId } from '../content/site'

type Props = { label: string; href: string; current: boolean; onNavigate: () => void }

/**
 * The Services link with its popup. Opens on mouse hover; the arrow button
 * opens it by keyboard or touch. The names hang from a root, and the panel beside
 * them shows what the one in use includes. On phones the list alone sits inside the main menu.
 */
export function ServicesMenu({ label, href, current, onNavigate }: Props) {
  const [open, setOpen] = useState(false)
  const [pointed, setPointed] = useState<ServiceId | null>(null)
  const { pathname } = useLocation()
  const here = services.find((s) => servicePath(s.id) === pathname)
  const shown = services.find((s) => s.id === pointed) ?? here ?? services[0]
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
    setPointed(null)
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
      <div id="services-menu" className="menu">
        <ul className="menu__list">
          {services.map((s, i) => (
            <li key={s.id} className={s === shown ? 'is-shown' : undefined} style={{ '--i': i } as CSSProperties}>
              <Link
                to={servicePath(s.id)}
                aria-current={s === here ? 'page' : undefined}
                onPointerEnter={() => setPointed(s.id)}
                onFocus={() => setPointed(s.id)}
                onClick={navigate}
              >
                <svg viewBox="0 0 52 40" aria-hidden="true">
                  <path className="menu__twig" d="M6 0C6 14 13 20 28 20" />
                  <g className="menu__leaf">
                    <path d="M27 20C31 11 43 11 51 20 43 29 31 29 27 20z" />
                    <path d="M28 20h18" />
                  </g>
                </svg>
                <span>{s.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        {/* Repeats the service's own page, so it is left out for screen readers */}
        <div className="menu__panel" aria-hidden="true">
          <svg viewBox="0 0 200 200">
            <path d="M200 200C190 120 120 60 30 70 30 150 110 205 200 200z" />
            <path d="M200 170C150 130 120 60 150 0 200 20 225 100 200 170z" />
          </svg>
          <div key={shown.id}>
            <p>{shown.text}</p>
            <ul>
              {serviceDetails[shown.id].groups
                .flatMap((group) => group.items)
                .map(([name]) => (
                  <li key={name}>{name}</li>
                ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
