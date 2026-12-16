import breakfast from '../assets/meal-breakfast.webp'
import dinner from '../assets/meal-dinner.webp'
import lunch from '../assets/meal-lunch.webp'
import snacks from '../assets/meal-snacks.webp'
import type { MealId } from '../content/site'

/* Square photos, 900 x 900 */
const photos: Record<MealId, string> = { breakfast, lunch, snacks, dinner }

/** The meal's name is always beside it, so alt is empty. */
export const MealArt = ({ id }: { id: MealId }) => <img src={photos[id]} alt="" loading="lazy" />
