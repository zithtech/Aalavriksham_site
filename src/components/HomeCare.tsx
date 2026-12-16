import { useRef } from 'react'
import { Link } from 'react-router'
import { homeCare, servicePath, site } from '../content/site'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { NightScene } from './NightScene'

export function HomeCare() {
  const ref = useRef<HTMLElement>(null)
  useScrollProgress(ref)

  return (
    <section className="homecare" id="home-care" ref={ref}>
      <div className="homecare__text">
        <div>
          <h2>When home is where they want to be</h2>
          <p>Home care services for elders who live in their own home, in the day and through the night.</p>
          <div className="actions">
            <a className="button button--light" href={site.phones[0].href}>
              Call {site.phones[0].label}
            </a>
            <Link className="text-link" to={servicePath('home')}>
              About home care
            </Link>
          </div>
        </div>
        <dl>
          {homeCare.map((item) => (
            <div key={item.name}>
              <dt>{item.name}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <NightScene />
    </section>
  )
}
