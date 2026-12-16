import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { navigation } from '../content/site'

/** Home page sections that have a navbar link. The Residents page has a preview section there too. */
const sections = navigation
  .map(({ href }) => ({ href, id: href === '/residents' ? 'residents' : href.split('#')[1] }))
  .filter(({ id }) => id)

/** The navbar link to highlight: the page, or on the home page the section being read. */
export function useCurrentLink() {
  const { pathname } = useLocation()
  const [section, setSection] = useState('/')

  useEffect(() => {
    if (pathname !== '/') return
    let frame = 0
    const update = () => {
      frame = 0
      const atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2
      const line = innerHeight * 0.4
      const reached = sections.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        return top !== undefined && (atEnd || top <= line)
      })
      setSection(reached.at(-1)?.href ?? '/')
    }
    const request = () => {
      frame ||= requestAnimationFrame(update)
    }
    request()
    addEventListener('scroll', request, { passive: true })
    addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', request)
      removeEventListener('resize', request)
    }
  }, [pathname])

  if (pathname.startsWith('/services/')) return '/#services'
  return pathname === '/' ? section : pathname
}
