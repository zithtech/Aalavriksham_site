import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import { findPage, pages } from './content/seo'
import { site } from './content/site'
import { head } from './head'

export const siteUrl = site.url
export const paths = pages.map((page) => page.path)

/** The finished HTML of one page, for scripts/prerender.mjs. Unknown paths give the "not found" page. */
export function render(path: string) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
  // React puts its image preloads first; they belong in <head>
  const preloads = html.match(/^(?:<link [^>]*>)*/)![0]
  return { head: `${head(findPage(path))}\n    ${preloads}`.trimEnd(), body: html.slice(preloads.length) }
}
