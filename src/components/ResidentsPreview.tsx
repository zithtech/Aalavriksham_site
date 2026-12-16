import { Link } from 'react-router'
import { residentVideos } from '../content/site'
import { ResidentVideos } from './ResidentVideos'

const LIMIT = 4

/** Home page section. Hidden on the live site until there is a real resident video. */
export function ResidentsPreview() {
  if (!residentVideos.length) return null

  return (
    <section className="residents-preview wrap" id="residents">
      <h2>What Our Residents Say</h2>
      <ResidentVideos titleAs="h3" limit={LIMIT} />
      {residentVideos.length > LIMIT && (
        <Link className="text-link" to="/residents">
          Watch all {residentVideos.length} videos
        </Link>
      )}
    </section>
  )
}
