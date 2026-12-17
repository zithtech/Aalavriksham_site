import { Link } from 'react-router'
import smiling from '../assets/elder-smiling.webp'
import { faq } from '../content/site'

/** The shared `name` lets the browser keep one answer open at a time, starting with the first. */
export function Faq() {
  return (
    <section className="faq wrap">
      <div>
        <h2>What families ask us</h2>
        <img
          src={smiling}
          width={739}
          height={415}
          loading="lazy"
          alt="An elderly woman in a green saree and gold nose rings, smiling warmly"
        />
      </div>
      <div>
        {faq.map(({ question, answer, link }, i) => (
          <details key={question} name="faq" open={i === 0}>
            <summary>
              <h3>{question}</h3>
              <Sprout />
            </summary>
            <div className="faq__answer">
              <p>{answer}</p>
              {link && (
                <Link className="text-link" to={link.href}>
                  {link.label}
                </Link>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}

/** A closed bud that unfolds into two leaves and a fig when its answer opens. */
const Sprout = () => (
  <svg className="sprout" viewBox="0 0 48 48" aria-hidden="true">
    <path className="sprout__stem" d="M24 38V27" />
    {['left', 'right'].map((side) => (
      <g key={side} className={`sprout__leaf sprout__leaf--${side}`}>
        <path d="M24 29C16.5 23 17 14 24 8 31 14 31.5 23 24 29z" />
        <path d="M24 27V14" />
      </g>
    ))}
    <circle className="sprout__fig" cx="24" cy="20" r="3.2" />
  </svg>
)
