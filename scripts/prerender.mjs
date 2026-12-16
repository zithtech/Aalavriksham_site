// Last step of `npm run build`: writes every page as finished HTML, so that search
// engines and link previews can read it without running JavaScript.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const { paths, render, siteUrl } = await import(new URL('dist-ssr/entry-server.js', root).href)
await rm(new URL('dist-ssr/', root), { recursive: true })

const fail = (message) => {
  console.error(`\n${message}\n`)
  process.exit(1)
}

if (siteUrl) {
  if (!URL.canParse(siteUrl) || new URL(siteUrl).origin !== siteUrl || !siteUrl.startsWith('https://'))
    fail(`site.url in src/content/site.ts should look like https://www.example.com, not "${siteUrl}".`)
} else if (process.env.VERCEL_ENV === 'production') {
  fail('Set site.url in src/content/site.ts to the live address before publishing. Search engines need it.')
} else {
  console.warn('\nsite.url is empty, so these pages ask search engines not to list them. Fine for a preview only.')
}

const write = async (file, text) => {
  const target = new URL(`dist/${file}`, root)
  await mkdir(new URL('./', target), { recursive: true })
  await writeFile(target, text)
}

const template = await readFile(new URL('dist/index.html', root), 'utf8')
for (const mark of ['<!--head-->', '<!--app-->']) {
  if (!template.includes(mark)) fail(`index.html has lost its ${mark} marker.`)
}

for (const path of [...paths, '/404']) {
  const { head, body } = render(path)
  const html = template.replace('<!--head-->', () => head).replace('<!--app-->', () => body)
  await write(path === '/' ? 'index.html' : `${path.slice(1)}.html`, html)
}

await write('robots.txt', `User-agent: *\nAllow: /\n${siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''}`)
if (siteUrl) {
  const urls = paths.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n')
  await write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
}

console.log(`Wrote ${paths.length} pages and 404.html to dist/`)
