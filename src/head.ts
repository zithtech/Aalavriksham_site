import { notFound, type Page } from './content/seo'
import { services, site } from './content/site'

// Used only by the build, so none of this reaches the browser as JavaScript.

/** Stands in until site.url is filled in. Pages built without it also ask not to be indexed. */
const base = site.url || 'https://domain-not-set.example'
const businessId = `${base}/#business`

const escape = (text: string) =>
  text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

const { street, city, state, postalCode } = site.postalAddress

/** Only facts the home has given us. Never add ratings or reviews that are not shown on the page. */
const business = {
  '@type': 'LocalBusiness',
  '@id': businessId,
  name: site.fullName,
  url: `${base}/`,
  logo: `${base}/logo.png`,
  image: `${base}/og.jpg`,
  telephone: site.phones.map((phone) => phone.href.replace('tel:', '')),
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: street,
    addressLocality: city,
    addressRegion: state,
    postalCode,
    addressCountry: 'IN',
  },
  areaServed: { '@type': 'City', name: city },
}

function structuredData(page: Page) {
  const url = base + page.path
  const service = services.find((s) => s.id === page.service)
  const graph: object[] = [business]
  if (service) {
    graph.push(
      {
        '@type': 'Service',
        name: service.name,
        description: page.description,
        url,
        provider: { '@id': businessId },
        areaServed: { '@type': 'City', name: city },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
          { '@type': 'ListItem', position: 2, name: service.name, item: url },
        ],
      },
    )
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')
}

/** The tags inside <head> for one page, or for the "not found" page when there is none. */
export function head(page?: Page) {
  if (!page) return `<title>${escape(notFound.title)}</title>\n    <meta name="robots" content="noindex" />`

  const title = escape(page.title)
  const description = escape(page.description)
  const url = base + page.path
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    ...(site.url ? [] : ['<meta name="robots" content="noindex" />']),
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="en_IN" />',
    `<meta property="og:site_name" content="${escape(site.fullName)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${base}/og.jpg" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="Eight smiling elders standing together in a courtyard" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<script type="application/ld+json">${structuredData(page)}</script>`,
  ].join('\n    ')
}
