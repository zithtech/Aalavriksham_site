import { Link } from 'react-router'
import { site } from '../content/site'

export function NotFound() {
  return (
    <div className="missing wrap">
      <h1>We can’t find that page</h1>
      <p>The address may have changed. Start again from the home page, or call us and we will help.</p>
      <div className="actions">
        <Link className="button" to="/">
          Go to the home page
        </Link>
        <a className="text-link" href={site.phones[0].href}>
          Call {site.phones[0].label}
        </a>
      </div>
    </div>
  )
}
