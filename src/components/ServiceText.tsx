import { serviceDetails } from '../content/serviceDetails'
import type { ServiceId } from '../content/site'

/** The in-depth text of one service, shared by its popup and its page. The parent needs the class `service-text`. */
export function ServiceText({ id, titleAs: Title }: { id: ServiceId; titleAs: 'h2' | 'h3' }) {
  const { groups, suits, ready } = serviceDetails[id]

  return (
    <>
      {groups.map((group) => (
        <section key={group.title}>
          <Title>{group.title}</Title>
          <dl>
            {group.items.map(([item, text]) => (
              <div key={item}>
                <dt>{item}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <section>
        <Title>Who it suits</Title>
        <ul>
          {suits.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </section>
      <section>
        <Title>When you call</Title>
        <p>It helps to have these ready: {ready}.</p>
      </section>
    </>
  )
}
