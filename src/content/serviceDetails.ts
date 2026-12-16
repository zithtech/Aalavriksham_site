import type { ServiceId } from './site'

export type ServiceDetail = {
  lead: string
  /** What is included. Each line is a short name and one sentence about it. */
  groups: { title: string; items: [name: string, text: string][] }[]
  suits: string[]
  /** What a family should have ready when they call */
  ready: string
}

/**
 * The in-depth text in each service's "View details" popup.
 * DRAFT: the names come from the posters and the brief; the sentences need the home's approval.
 */
export const serviceDetails: Record<ServiceId, ServiceDetail> = {
  living: {
    lead: 'A settled home for elders who would like good company, regular meals and help close by, without the work of running a house.',
    groups: [
      {
        title: 'What is included',
        items: [
          ['A comfortable room', 'Clean, safe and homely, with housekeeping and laundry taken care of.'],
          ['Vegetarian meals', 'Breakfast, lunch, snacks and dinner, every day.'],
          ['Care at every hour', 'Personal assistance by day and by night.'],
          ['Health support', 'Medical support and regular check-ups.'],
          ['Company and activities', 'People to talk to, and things to do together.'],
        ],
      },
    ],
    suits: [
      'Elders who live alone and would like company',
      'Parents whose children live or work far away',
      'Anyone who finds cooking and housework tiring',
    ],
    ready: 'your elder’s age, daily routine, food habits and any health conditions',
  },
  patient: {
    lead: 'For elders who need hands-on help every day. Stay for a short time or a long one, and change the plan as needs change.',
    groups: [
      {
        title: 'What is included',
        items: [
          ['Daily care', 'Personal care and assistance, day and night.'],
          ['Help with activities', 'A steady hand with bathing, dressing, eating and moving about.'],
          ['Medicines on time', 'Given as the doctor has prescribed.'],
          ['Health check-ups', 'Regular checks, and medical support when it is needed.'],
          ['A safe, comfortable stay', 'A clean room, vegetarian meals, laundry and housekeeping.'],
        ],
      },
    ],
    suits: [
      'Elders who can no longer manage daily tasks alone',
      'Elders with a long-term illness who need regular care',
      'Families who need help for a while, or for good',
    ],
    ready: 'the current medicines, recent medical reports and the help needed each day',
  },
  prepost: {
    lead: 'The days around a hospital stay are the hardest to manage alone. We help your elder get ready for it, and recover well after it.',
    groups: [
      {
        title: 'Before hospitalization',
        items: [
          ['Health monitoring', 'Regular checks, and an early consultation if something changes.'],
          ['Medication management', 'The right medicines at the right time before admission.'],
          ['Care coordination', 'We stay in touch with the hospital about what is needed.'],
        ],
      },
      {
        title: 'After hospitalization',
        items: [
          ['Help with recovery', 'Rest, meals and personal care while strength returns.'],
          ['Physiotherapy support', 'Help with the exercises and rehabilitation the doctor advises.'],
          ['Follow-ups and checks', 'Regular health checks and reminders for follow-up visits.'],
        ],
      },
    ],
    suits: [
      'Elders with a planned surgery or admission',
      'Elders just discharged who are not ready to manage at home',
      'Families who cannot take long leave from work',
    ],
    ready: 'the admission or discharge date, the discharge summary if there is one, and the doctor’s advice',
  },
  hospital: {
    lead: 'A hospital is easier with someone beside you. We support your elder from admission through to recovery, and keep the family informed.',
    groups: [
      {
        title: 'What is included',
        items: [
          ['Admission support', 'Help with getting there, the paperwork and settling in.'],
          ['A caregiver beside them', 'Someone to assist and keep them company during the stay.'],
          ['Doctor coordination', 'We follow what the doctors advise and pass it on to you.'],
          ['Medication management', 'Keeping track of what is prescribed, and when it is due.'],
          ['Recovery care', 'Continued care after the hospital stay is over.'],
        ],
      },
    ],
    suits: [
      'Elders who have no one nearby to go with them',
      'Families in another city or country',
      'Family members who need to share the hours at the hospital',
    ],
    ready: 'the hospital’s name, the date of the visit or admission, and a family contact number',
  },
  home: {
    lead: 'Good care does not always mean leaving home. Our support can come to your elder, in the place they know best.',
    groups: [
      {
        title: 'What is included',
        items: [
          ['24/7 nursing', 'Nursing care at home, through the day and the night.'],
          ['Ambulance service', 'Transport arranged when your elder needs to be moved.'],
          ['On-call doctor', 'A doctor you can reach when something doesn’t feel right.'],
        ],
      },
    ],
    suits: [
      'Elders who are happiest in their own home',
      'Elders recovering in bed, or who find travel difficult',
      'Families who need trained help beside them',
    ],
    ready: 'your address, the hours of care you need, and your elder’s present condition',
  },
  temporary: {
    lead: 'A comfortable place to stay for a limited time, with the same meals, care and company as everyone else in the home.',
    groups: [
      {
        title: 'What is included',
        items: [
          ['A ready room', 'Clean, comfortable and looked after, with laundry and housekeeping.'],
          ['Vegetarian meals', 'Breakfast, lunch, snacks and dinner, every day.'],
          ['Care and assistance', 'Personal help at every hour of the stay.'],
          ['Medical support', 'Help when it is needed, and regular check-ups.'],
        ],
      },
    ],
    suits: [
      'Elders whose family is travelling',
      'Families whose usual caregiver needs a break',
      'Elders who would like to try the home before deciding',
    ],
    ready: 'the dates of the stay, current medicines and any food preferences',
  },
}
