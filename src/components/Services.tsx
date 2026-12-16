import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { servicePath, services, type ServiceId } from '../content/site'
import { ServiceArt } from './ServiceArt'
import { ServiceDetails } from './ServiceDetails'

export function Services({ onEnquire }: { onEnquire: (id: ServiceId) => void }) {
  const [active, setActive] = useState<ServiceId>(services[0].id)
  const [viewing, setViewing] = useState<ServiceId | null>(null)
  const list = useRef<HTMLUListElement>(null)

  const stage = useRef<HTMLDivElement>(null)

  // The picture follows the scroll. An invisible line sweeps down the list while
  // the picture is pinned, so all services get their turn with it fully in view.
  useEffect(() => {
    // Held here because a scroll can still arrive just after React clears the refs on leaving the page
    const listEl = list.current!
    const stageEl = stage.current!
    const items = [...listEl.children] as HTMLElement[]
    let frame = 0

    const measure = () => {
      const listTop = listEl.getBoundingClientRect().top
      const height = listEl.offsetHeight
      const pinned = stageEl.offsetHeight
      const pinnedAt = parseFloat(getComputedStyle(stageEl).top)
      return { listTop, height, travel: pinned ? height - pinned : 0, pinnedAt }
    }
    const update = () => {
      frame = 0
      const { listTop, height, travel, pinnedAt } = measure()
      if (travel <= 0) return
      const progress = Math.min(1, Math.max(0, (pinnedAt - listTop) / travel))
      const line = listTop + progress * height
      const hit = items.findLast((item) => item.getBoundingClientRect().top <= line) ?? items[0]
      setActive(hit.dataset.id as ServiceId)
    }
    // Links to a service land where the line is at the middle of that service
    const place = () => {
      const { listTop, height, travel } = measure()
      for (const item of items) {
        const top = item.getBoundingClientRect().top - listTop
        const middle = ((top + item.offsetHeight / 2) / height) * travel
        const scrolled = Math.min(top, middle) // never hide its heading under the navbar
        item.style.scrollMarginTop = travel > 0 ? `${top - scrolled}px` : ''
      }
    }
    const request = () => {
      frame ||= requestAnimationFrame(update)
    }

    place()
    const resize = new ResizeObserver(place)
    resize.observe(listEl)
    resize.observe(stageEl)
    addEventListener('scroll', request, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      removeEventListener('scroll', request)
    }
  }, [])

  return (
    <section className="services wrap" id="services">
      <h2>Care for a few days, or for the years ahead</h2>
      <div className="services__body">
        <div className="services__stage" ref={stage} aria-hidden="true">
          {services.map((s) => (
            <div key={s.id} className={s.id === active ? 'is-active' : undefined}>
              <ServiceArt id={s.id} />
            </div>
          ))}
        </div>
        <ul className="services__list" ref={list}>
          {services.map((s) => (
            <li
              key={s.id}
              id={`service-${s.id}`}
              data-id={s.id}
              className={s.id === active ? 'is-active' : undefined}
              onPointerMove={() => setActive(s.id)}
              onFocus={() => setActive(s.id)}
            >
              <div className="services__inline">
                <ServiceArt id={s.id} small />
              </div>
              <div>
                <h3>
                  <Link to={servicePath(s.id)}>{s.name}</Link>
                </h3>
                <p>{s.text}</p>
                <div className="services__actions">
                  <button
                    className="view"
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`View details: ${s.name}`}
                    onClick={() => setViewing(s.id)}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M1.5 12C4.2 7.2 7.8 4.9 12 4.9S19.8 7.2 22.5 12c-2.7 4.8-6.3 7.1-10.5 7.1S4.2 16.8 1.5 12z" />
                      <circle cx="12" cy="12" r="3.2" />
                    </svg>
                    <span>View details</span>
                  </button>
                  <a className="text-link" href="#contact" onClick={() => onEnquire(s.id)}>
                    Make an enquiry
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {viewing && <ServiceDetails id={viewing} onClose={() => setViewing(null)} onEnquire={onEnquire} />}
    </section>
  )
}
