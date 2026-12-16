import homeCareThumb from '../assets/home-care-thumb.webp'
import homeCarePoster from '../assets/home-care.webp'
import hospitalThumb from '../assets/hospital-support-thumb.webp'
import hospitalPoster from '../assets/hospital-support.webp'
import patientThumb from '../assets/patient-care-thumb.webp'
import patientPoster from '../assets/patient-care.webp'
import prePostThumb from '../assets/pre-post-care-thumb.webp'
import prePostPoster from '../assets/pre-post-care.webp'
import livingThumb from '../assets/senior-living-thumb.webp'
import livingPoster from '../assets/senior-living.webp'
import temporaryThumb from '../assets/temporary-stay-thumb.webp'
import temporaryPoster from '../assets/temporary-stay.webp'
import type { ServiceId } from '../content/site'

type Poster = { whole: string; small: string; width: number; height: number; alt: string }

/** Each service's poster with its size and description, plus a close-up without text for thumbnails (all 384 x 480). */
const posters: Record<ServiceId, Poster> = {
  living: {
    whole: livingPoster,
    small: livingThumb,
    width: 1254,
    height: 1254,
    alt: 'Four elders laughing over coffee in a garden',
  },
  patient: {
    whole: patientPoster,
    small: patientThumb,
    width: 1234,
    height: 1275,
    alt: 'A caregiver leaning over a smiling elder in a wheelchair',
  },
  prepost: {
    whole: prePostPoster,
    small: prePostThumb,
    width: 1199,
    height: 1312,
    alt: 'A caregiver beside a smiling elder who is resting on a sofa',
  },
  hospital: {
    whole: hospitalPoster,
    small: hospitalThumb,
    width: 1254,
    height: 1254,
    alt: 'An elder in a hospital bed, with a caregiver on one side and a family member on the other',
  },
  home: {
    whole: homeCarePoster,
    small: homeCareThumb,
    width: 1254,
    height: 1254,
    alt: 'A nurse with a stethoscope beside an elder in an armchair at home',
  },
  temporary: {
    whole: temporaryPoster,
    small: temporaryThumb,
    width: 1254,
    height: 1254,
    alt: 'A bright bedroom with a made bed, a lamp and a packed suitcase',
  },
}

/** `small` picks the close-up. The service's name is always beside it, so alt is empty. */
export function ServiceArt({ id, small }: { id: ServiceId; small?: boolean }) {
  const { whole, width, height } = posters[id]
  return small ? (
    <img src={posters[id].small} width={384} height={480} loading="lazy" alt="" />
  ) : (
    <img src={whole} width={width} height={height} loading="lazy" alt="" />
  )
}

/** The main picture of a service's own page: described, and loaded straight away. */
export function ServicePoster({ id }: { id: ServiceId }) {
  const { whole, width, height, alt } = posters[id]
  return <img src={whole} width={width} height={height} fetchPriority="high" alt={alt} />
}
