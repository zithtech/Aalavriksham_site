import { Link } from 'react-router'
import elder from '../assets/elder-wall.webp'
import wall from '../assets/elder-wall-background.webp'
import { promise } from '../content/site'

/** A portrait in focus, against her own red wall blurred across the full width of the page. */
export function PromiseBand() {
  return (
    <section className="promise">
      <img className="promise__wall" src={wall} width={560} height={371} loading="lazy" alt="" />
      <div className="promise__inner wrap">
        <div className="promise__text">
          <h2>{promise}</h2>
          <Link className="button button--light" to="/about">
            About our home
          </Link>
        </div>
        <img
          className="promise__elder"
          src={elder}
          width={700}
          height={464}
          loading="lazy"
          alt="An elderly woman with silver hair, in a red patterned saree"
        />
      </div>
    </section>
  )
}
