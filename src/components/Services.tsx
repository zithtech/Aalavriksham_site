import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { servicePath, services, type ServiceId } from '../content/site'
import { ServiceDetails } from './ServiceDetails'
import { ServiceTree } from './ServiceTree'

export function Services({ onEnquire }: { onEnquire: (id: ServiceId) => void }) {
  const [viewing, setViewing] = useState<ServiceId | null>(null)
  const list = useRef<HTMLUListElement>(null)

  return (
    <section className="services wrap" id="services">
      <ServiceTree list={list} />
      <h2>Care for a few days, or for the years ahead</h2>
      <ul className="services__list" ref={list}>
        {services.map((s) => (
          <li key={s.id} id={`service-${s.id}`}>
            <div className="services__item">
              <h3>
                <Link to={servicePath(s.id)}>{s.name}</Link>
              </h3>
              <p>{s.text}</p>
              <div className="services__actions">
                <button
                  className="button button--small button--outline"
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`View details: ${s.name}`}
                  onClick={() => setViewing(s.id)}
                >
                  View details
                </button>
                <a className="text-link" href="#contact" onClick={() => onEnquire(s.id)}>
                  Make an enquiry
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {viewing && <ServiceDetails id={viewing} onClose={() => setViewing(null)} onEnquire={onEnquire} />}
    </section>
  )
}
