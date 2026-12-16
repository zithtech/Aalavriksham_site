import { residentVideos, servicePath, site, type ServiceId } from './site'

/** What Google and link previews show for each page. Keep descriptions under about 160 characters. */
export type Page = { path: string; title: string; description: string; service?: ServiceId }

const servicePages: Record<ServiceId, { title: string; description: string }> = {
  living: {
    title: 'Senior Living in Madipakkam, Chennai',
    description:
      'A safe, homely place for elders in Madipakkam, Chennai, with a comfortable room, vegetarian meals, housekeeping, good company and care day and night.',
  },
  patient: {
    title: 'Patient Care for Elders in Madipakkam, Chennai',
    description:
      'Short and long-term stays in Madipakkam, Chennai, for elders who need daily care: help with bathing, dressing, eating and moving, and medicines on time.',
  },
  prepost: {
    title: 'Pre & Post Hospitalization Care in Chennai',
    description:
      'Care for elders in Chennai before a hospital admission and through recovery after it, with health checks, medicines on time and physiotherapy support.',
  },
  hospital: {
    title: 'Hospital Support for Elders in Chennai',
    description:
      'Someone beside your elder at the hospital in Chennai: help with admission, a caregiver during the stay, doctor coordination and updates for the family.',
  },
  home: {
    title: 'Home Care & Nursing for Elders in Chennai',
    description: `Home care for elders in Chennai, with 24/7 nursing, ambulance service and an on-call doctor, in the place your elder knows best. Call ${site.phones[0].label}.`,
  },
  temporary: {
    title: 'Short Stay for Elders in Madipakkam, Chennai',
    description:
      'Short stays for elders in Madipakkam, Chennai, when family is travelling or a caregiver needs a break. Vegetarian meals, personal care and medical support.',
  },
}

/** Every page on the live site. The build writes one HTML file and one sitemap entry for each. */
export const pages: Page[] = [
  {
    path: '/',
    title: `Senior Living & Elder Care in Madipakkam, Chennai | ${site.name}`,
    description: `A senior living and old age home in Madipakkam, Chennai, with vegetarian meals, 24×7 care, post-hospital recovery and home care. Call ${site.phones[0].label}.`,
  },
  {
    path: '/about',
    title: `About ${site.name} | Senior Living Home in Madipakkam`,
    description:
      'Aalavriksham is a senior living home in LIC Nagar, Madipakkam, Chennai, for elders who want to live well, recover well and never feel alone.',
  },
  ...(Object.keys(servicePages) as ServiceId[]).map((id) => ({
    path: servicePath(id),
    title: `${servicePages[id].title} | ${site.name}`,
    description: servicePages[id].description,
    service: id,
  })),
  ...(residentVideos.length
    ? [
        {
          path: '/residents',
          title: `What Our Residents Say | ${site.fullName}`,
          description: 'Life at Aalavriksham Senior Living in Madipakkam, Chennai, in the words of the elders who live here.',
        },
      ]
    : []),
]

export const notFound = { title: `Page not found | ${site.fullName}` }

export const findPage = (pathname: string) => pages.find((page) => page.path === (pathname.replace(/\/+$/, '') || '/'))
