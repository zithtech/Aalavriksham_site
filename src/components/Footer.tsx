import { Link } from 'react-router'
import { navigation, site } from '../content/site'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <p className="footer__name">{site.name}</p>
      <div className="footer__row">
        <p>{site.tagline}</p>
        <nav aria-label="Footer">
          {navigation.map((item) => (
            <Link key={item.href} to={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        {/* Built pages keep the year they were built in until this runs */}
        <p suppressHydrationWarning>
          © {year} {site.fullName}
        </p>
      </div>
    </footer>
  )
}
