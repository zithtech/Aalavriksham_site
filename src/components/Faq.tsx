import { Link } from 'react-router'
import { faq } from '../content/site'

export function Faq() {
  return (
    <section className="faq wrap">
      <h2>What families ask us</h2>
      <dl>
        {faq.map(({ question, answer, link }) => (
          <div key={question}>
            <dt>{question}</dt>
            <dd>{answer}</dd>
            {link && (
              <dd>
                <Link className="text-link" to={link.href}>
                  {link.label}
                </Link>
              </dd>
            )}
          </div>
        ))}
      </dl>
    </section>
  )
}
