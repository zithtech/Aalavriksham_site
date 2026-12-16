import { Link } from 'react-router'
import { Branch } from '../components/Branch'
import { ResidentVideos } from '../components/ResidentVideos'
import { site } from '../content/site'

export function Residents() {
  return (
    <div className="residents wrap">
      <Branch />
      <header className="residents__intro">
        <h1>What Our Residents Say</h1>
        <p>Life here, in the words of the people who know it best. Press play to listen.</p>
      </header>
      <ResidentVideos titleAs="h2" />
      <section className="residents__next">
        <h2>Come and meet everyone yourself</h2>
        <div className="actions">
          <Link className="button" to="/#contact">
            Make an enquiry
          </Link>
          <a className="text-link" href={site.phones[0].href}>
            Call {site.phones[0].label}
          </a>
        </div>
      </section>
    </div>
  )
}
