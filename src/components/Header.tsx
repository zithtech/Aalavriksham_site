import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { navigation, site } from '../content/site'
import { LogoMark } from './Logo'
import { ServicesMenu } from './ServicesMenu'
import { useCurrentLink } from './useCurrentLink'

export function Header() {
  const [open, setOpen] = useState(false)
  const current = useCurrentLink()

  useEffect(() => {
    if (!open) return
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', close)
    return () => removeEventListener('keydown', close)
  }, [open])

  return (
    <header className="header">
      <Link className="brand" to="/" onClick={() => setOpen(false)}>
        <LogoMark />
        <span>
          {site.name}
          <small>Senior Living</small>
        </span>
      </Link>
      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="main-nav" className={open ? 'nav is-open' : 'nav'} aria-label="Main">
        {navigation.map((item) =>
          item.href === '/#services' ? (
            <ServicesMenu key={item.href} {...item} current={item.href === current} onNavigate={() => setOpen(false)} />
          ) : (
            <Link
              key={item.href}
              to={item.href}
              aria-current={item.href === current ? (item.href.includes('#') ? 'location' : 'page') : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ),
        )}
        <a className="button button--small" href={site.phones[0].href}>
          Call {site.phones[0].label}
        </a>
      </nav>
    </header>
  )
}
