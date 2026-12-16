import { site } from '../content/site'
import { BanyanCanvas } from './BanyanCanvas'

export function Hero() {
  return (
    <section className="hero" id="top">
      <BanyanCanvas />
      <div className="hero__text">
        <h1>Companionship, love, dignity and care, every day.</h1>
        <p>
          {site.name} is a senior living home in Madipakkam, Chennai, for a short recovery or a long, settled stay.
        </p>
        <div className="actions">
          <a className="button" href="#contact">
            Make an enquiry
          </a>
          <a className="text-link" href={site.phones[0].href}>
            Call {site.phones[0].label}
          </a>
        </div>
      </div>
    </section>
  )
}
