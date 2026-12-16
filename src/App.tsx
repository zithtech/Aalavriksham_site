import { useEffect, useRef } from 'react'
import { Link, Route, Routes, useLocation, useNavigationType } from 'react-router'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { findPage, notFound } from './content/seo'
import { residentVideos, site } from './content/site'
import { About } from './pages/About'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Residents } from './pages/Residents'
import { Service } from './pages/Service'

export default function App() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const previousPath = useRef('')

  // Scroll to #sections, including from another page, and start new pages at the top
  useEffect(() => {
    const samePage = previousPath.current === location.pathname
    previousPath.current = location.pathname
    document.title = (findPage(location.pathname) ?? notFound).title

    const behavior = samePage ? 'auto' : 'instant'
    const target = location.hash && document.getElementById(location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior })
    else if (navigationType !== 'POP') scrollTo({ top: 0, behavior })
  }, [location, navigationType])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services/:slug" element={<Service />} />
          {residentVideos.length > 0 && <Route path="/residents" element={<Residents />} />}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <div className="callbar">
        <a className="button" href={site.phones[0].href}>
          Call us
        </a>
        {/* Service pages have their own form, with the service already chosen */}
        <Link className="button button--outline" to={findPage(location.pathname)?.service ? '#contact' : '/#contact'}>
          Enquire
        </Link>
      </div>
    </>
  )
}
