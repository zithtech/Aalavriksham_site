import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { serviceDetails } from '../content/serviceDetails'
import { servicePath, services, site, type ServiceId } from '../content/site'
import { BanyanCanvas } from './BanyanCanvas'
import { ServiceText } from './ServiceText'

type Props = { id: ServiceId; onClose: () => void; onEnquire: (id: ServiceId) => void }

/** In-depth popup for one service, with the hero's banyan growing in its corner. */
export function ServiceDetails({ id, onClose, onEnquire }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { name } = services.find((s) => s.id === id)!
  const { lead } = serviceDetails[id]

  useEffect(() => {
    if (!dialog.current!.open) dialog.current!.showModal()
  }, [])

  const close = () => dialog.current!.close()

  return (
    <dialog
      ref={dialog}
      className="service-popup"
      aria-labelledby="details-title"
      onClose={onClose}
      // Only the backdrop reports the dialog itself as the target
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="service-popup__page">
        <div className="service-popup__tree" aria-hidden="true">
          <BanyanCanvas corner />
        </div>
        <header>
          <h2 id="details-title">{name}</h2>
          <p>{lead}</p>
        </header>
        <div className="service-popup__text service-text" role="region" aria-label={`${name} in detail`} tabIndex={0}>
          <ServiceText id={id} titleAs="h3" />
          <Link className="text-link" to={servicePath(id)}>
            Read the full page
          </Link>
        </div>
        <footer>
          <a
            className="button"
            href="#contact"
            onClick={() => {
              onEnquire(id)
              close()
            }}
          >
            Make an enquiry
          </a>
          <a className="text-link" href={site.phones[0].href}>
            Call {site.phones[0].label}
          </a>
        </footer>
      </div>
      <button className="service-popup__close" type="button" onClick={close} aria-label="Close">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      </button>
    </dialog>
  )
}
