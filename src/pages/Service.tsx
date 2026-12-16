import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { Contact } from '../components/Contact'
import { ServiceArt, ServicePoster } from '../components/ServiceArt'
import { ServiceText } from '../components/ServiceText'
import { serviceDetails } from '../content/serviceDetails'
import { servicePath, services, site, type ServiceId } from '../content/site'
import { NotFound } from './NotFound'

export function Service() {
  const { slug } = useParams()
  const service = services.find((s) => s.slug === slug)
  // The key gives each service a fresh enquiry form
  return service ? <ServicePage key={service.id} id={service.id} name={service.name} /> : <NotFound />
}

function ServicePage({ id, name }: { id: ServiceId; name: string }) {
  const [enquiry, setEnquiry] = useState<ServiceId>(id)

  return (
    <>
      <div className="service wrap">
        <nav className="service__trail" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li aria-current="page">{name}</li>
          </ol>
        </nav>
        <div className="service__top">
          <div>
            <h1>{name}</h1>
            <p className="service__place">{site.fullName}, Madipakkam, Chennai</p>
            <p className="service__lead">{serviceDetails[id].lead}</p>
            <div className="actions">
              <a className="button" href="#contact">
                Make an enquiry
              </a>
              <a className="text-link" href={site.phones[0].href}>
                Call {site.phones[0].label}
              </a>
            </div>
          </div>
          <ServicePoster id={id} />
        </div>
        <div className="service__text service-text">
          <ServiceText id={id} titleAs="h2" />
        </div>
      </div>

      <section className="service__others wrap">
        <h2>Our other services</h2>
        <ul>
          {services
            .filter((s) => s.id !== id)
            .map((s) => (
              <li key={s.id}>
                <Link to={servicePath(s.id)}>
                  <ServiceArt id={s.id} small />
                  <span>{s.name}</span>
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <Contact service={enquiry} onServiceChange={setEnquiry} />
    </>
  )
}
