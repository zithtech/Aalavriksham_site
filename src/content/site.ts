/**
 * All website copy and business details live here.
 * Edit this file to change text; components only handle presentation.
 */
export const site = {
  /** The live address, from the VITE_SITE_URL environment variable. Google will not list the site until it is set. */
  url: ((import.meta.env.VITE_SITE_URL as string | undefined) ?? '').trim().replace(/\/+$/, ''),
  name: 'Aalavriksham',
  fullName: 'Aalavriksham Senior Living',
  tagline: 'Companionship, love, dignity and care in every day life',
  contactPerson: 'B. Sasikala',
  phones: [
    { label: '98407 29797', href: 'tel:+919840729797' },
    { label: '98407 79797', href: 'tel:+919840779797' },
  ],
  email: 'aalavrikshamseniorliving@gmail.com',
  address: ['Plot No. 129, LIC Nagar, 1st Street', 'Madipakkam, Chennai – 600 091', 'Tamil Nadu'],
  /** The same address again, in the parts search engines ask for */
  postalAddress: {
    street: 'Plot No. 129, LIC Nagar, 1st Street, Madipakkam',
    city: 'Chennai',
    state: 'Tamil Nadu',
    postalCode: '600091',
  },
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('LIC Nagar 1st Street, Madipakkam, Chennai 600091'),
} as const

export type ResidentVideo = {
  /** The part after watch?v= or /shorts/ in the YouTube link */
  youtubeId: string
  title: string
  /** The shape of the picture itself, ignoring any black bars */
  shape: 'wide' | 'tall'
  /** Seconds to skip at the beginning */
  start?: number
  /** Whose resident this really is, when it is not one of ours */
  sampleFrom?: string
}

// Aalavriksham's own resident videos go here. They appear on the live site.
const ourVideos: ResidentVideo[] = []

// Stand-ins for local development only; they are removed from the live build.
// All four belong to Aayushka Assisted Living and show that home's residents.
const sampleVideos: ResidentVideo[] = import.meta.env.DEV
  ? [
      {
        youtubeId: 'mdNt6-wlZcI',
        title: 'A heartfelt story from Mrs. Ramani',
        shape: 'tall',
        start: 37,
        sampleFrom: 'Aayushka Assisted Living',
      },
      {
        youtubeId: 'fQVHMjUZYhM',
        title: 'Jayalaxmi Ma shares her journey',
        shape: 'tall',
        sampleFrom: 'Aayushka Assisted Living',
      },
      {
        youtubeId: 'tbUlne60WxU',
        title: 'Soundarajan’s journey: a life of dignity and care',
        shape: 'tall',
        start: 20,
        sampleFrom: 'Aayushka Assisted Living',
      },
      {
        youtubeId: 'XcCgPZQe5RU',
        title: 'A journey with Aayushka',
        shape: 'tall',
        sampleFrom: 'Aayushka Assisted Living',
      },
    ]
  : []

export const residentVideos = [...ourVideos, ...sampleVideos]

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/#services' },
  { label: 'Home care', href: '/#home-care' },
  { label: 'Facilities', href: '/#facilities' },
  // Appears in the live site once there is at least one real resident video
  ...(residentVideos.length ? [{ label: 'Residents', href: '/residents' }] : []),
  { label: 'Contact', href: '/#contact' },
]

export const values = [
  { name: 'Companionship', text: 'Someone to talk with, eat with and sit beside.' },
  { name: 'Love', text: 'The warmth of family, in a place that feels like home.' },
  { name: 'Dignity', text: 'Every person’s habits, pace and privacy respected.' },
  { name: 'Care', text: 'Personal assistance close at hand, day and night.' },
] as const

// DRAFT: written for the first version of the site. Replace with Aalavriksham's own words.
export const about: {
  title: string
  intro: string
  story: { title: string; paragraphs: string[] }
  vision: string
  mission: string
  facts: { value: string; label: string }[]
} = {
  title: 'A home where elders are family',
  intro:
    'Aalavriksham is a senior living home in LIC Nagar, Madipakkam, for elders who want to live well, recover well, and never feel alone.',
  story: {
    title: 'Why we do this',
    paragraphs: [
      'Every family wants the same thing for their parents: good food, good care, and someone who is always there. Work, distance and health can make that hard to give.',
      'So we share it with you. Some elders make Aalavriksham their home for good. Others come to recover after a hospital stay, or to stay for a short while.',
    ],
  },
  vision: 'That growing older never has to mean growing lonely.',
  mission:
    'To give every elder a safe and homely place to live, with good food, good company and care at every hour.',
  // Only facts we know. Good ones to add: year started, elders cared for, number of staff.
  facts: [
    { value: '24×7', label: 'care and personal assistance' },
    { value: '4', label: 'vegetarian meals every day' },
    { value: '6', label: 'services, at our home and yours' },
  ],
}

export type ServiceId = 'living' | 'patient' | 'prepost' | 'hospital' | 'home' | 'temporary'

/** `slug` is the end of the service's web address: /services/slug. Changing one breaks existing links to it. */
export const services: { id: ServiceId; slug: string; name: string; text: string }[] = [
  {
    id: 'living',
    slug: 'senior-living',
    name: 'Senior living',
    text: 'A safe, comfortable and homely place to live, with meals, housekeeping and company.',
  },
  {
    id: 'patient',
    slug: 'patient-care',
    name: 'Patient care',
    text: 'Short-term to long-term stays for elders who need daily care and assistance.',
  },
  {
    id: 'prepost',
    slug: 'pre-post-hospitalization-care',
    name: 'Pre and post hospitalization care',
    text: 'Support in the days before a hospital admission and through recovery after it.',
  },
  {
    id: 'hospital',
    slug: 'hospital-support',
    name: 'Hospital support and assistance',
    text: 'A helping hand for your elder when a hospital visit or stay is needed.',
  },
  {
    id: 'home',
    slug: 'home-care',
    name: 'Home care services',
    text: 'Nursing, ambulance and on-call doctor support at your own home.',
  },
  {
    id: 'temporary',
    slug: 'temporary-stay',
    name: 'Temporary accommodation',
    text: 'A comfortable place to stay for a limited time, for as long as it is needed.',
  },
]

/** The line beside the portrait on the red wall, from the vision above */
export const promise = 'Growing older never has to mean growing lonely'

export const servicePath = (id: ServiceId) => `/services/${services.find((s) => s.id === id)!.slug}`

export type HomeCareId = 'nursing' | 'ambulance' | 'doctor'

export const homeCare: { id: HomeCareId; name: string; text: string }[] = [
  { id: 'nursing', name: '24/7 nursing', text: 'Nursing care at home, through the day and the night.' },
  { id: 'ambulance', name: 'Ambulance service', text: 'Transport arranged when your elder needs to be moved.' },
  { id: 'doctor', name: 'On-call doctor', text: 'A doctor you can reach when something doesn’t feel right.' },
]

export type MealId = 'breakfast' | 'lunch' | 'snacks' | 'dinner'

export const meals: { id: MealId; name: string }[] = [
  { id: 'breakfast', name: 'Breakfast' },
  { id: 'lunch', name: 'Lunch' },
  { id: 'snacks', name: 'Snacks' },
  { id: 'dinner', name: 'Dinner' },
]

export const facilities = [
  { name: 'A homely stay', text: 'Safe, comfortable rooms in a home made for elders.' },
  { name: '24×7 personal care', text: 'Care and personal assistance at every hour.' },
  { name: 'Medical support', text: 'Help when it is needed, and regular health check-ups.' },
  { name: 'Rooms kept fresh', text: 'Cleaning, laundry and housekeeping are taken care of.' },
] as const

// DRAFT: every answer repeats something said elsewhere on the site. Needs the home's approval.
export const faq: { question: string; answer: string; link?: { label: string; href: string } }[] = [
  {
    question: 'Is Aalavriksham an old age home?',
    answer:
      'Yes, if that is the name you know it by. We call it senior living, because elders live here at their own pace, with good company, regular meals and care at every hour.',
    link: { label: 'About senior living', href: servicePath('living') },
  },
  {
    question: 'Can my parent come for a short stay?',
    answer:
      'Yes. Elders can stay for a limited time: while the family is travelling, when the usual caregiver needs a break, or to recover after a hospital stay.',
    link: { label: 'About temporary stays', href: servicePath('temporary') },
  },
  {
    question: 'Is the food vegetarian?',
    answer: 'Yes. Breakfast, lunch, snacks and dinner are all vegetarian, every day.',
  },
  {
    question: 'Can you care for my parent at our own home?',
    answer: 'Yes. Our home care services bring nursing, ambulance and on-call doctor support to your elder.',
    link: { label: 'About home care', href: servicePath('home') },
  },
  {
    question: 'Where are you?',
    answer: `${site.address.join(', ')}.`,
  },
]

export const enquiryOptions = {
  who: ['my mother', 'my father', 'my parents', 'my spouse', 'a relative', 'myself'],
  when: ['as soon as possible', 'within a month', 'in a few months', 'when the time is right'],
} as const
