import { useRef } from 'react'
import { Link } from 'react-router'
import { homeCare, servicePath, site } from '../content/site'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { Doorway, Eave, Kolam } from './HomeFront'

/** The front of a home. Its three doors open on the help that can come to it. */
export function HomeCare() {
  const doors = useRef<HTMLUListElement>(null)
  useScrollProgress(doors)

  return (
    <section className="homecare" id="home-care">
      <Eave />
      <div className="homecare__intro wrap">
        <h2>When home is where they want to be</h2>
        <div>
          <p>Home care services for elders who live in their own home, in the day and through the night.</p>
          <div className="actions">
            <a className="button" href={site.phones[0].href}>
              Call {site.phones[0].label}
            </a>
            <Link className="text-link" to={servicePath('home')}>
              About home care
            </Link>
          </div>
        </div>
      </div>
      <ul className="homecare__doors" ref={doors}>
        {homeCare.map((item, i) => (
          <li key={item.id}>
            <Doorway id={item.id} index={i} />
            <Kolam />
            <div>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
