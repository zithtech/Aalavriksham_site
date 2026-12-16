import { Link } from 'react-router'
import { about, site } from '../content/site'
import group from '../assets/about-group.webp'
import missionPhoto from '../assets/about-mission.webp'
import storyPhoto from '../assets/about-story.webp'
import visionPhoto from '../assets/about-vision.webp'

export function About() {
  const { story } = about

  return (
    <div className="about">
      <div className="about__group">
        <div className="about__heading">
          <p className="about__label">About us</p>
          <h1>{about.title}</h1>
          <p>{about.intro}</p>
        </div>
        <img
          src={group}
          width={1672}
          height={941}
          fetchPriority="high"
          alt="Eight smiling elders in sarees and veshtis, standing together in the courtyard of a tiled-roof house"
        />
      </div>

      <div className="about__story wrap">
        <div>
          <h2>{story.title}</h2>
          {story.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <div className="about__person">
            <p>
              <strong>{site.contactPerson}</strong>
              will be glad to answer your questions.
            </p>
            <a className="button" href={site.phones[0].href}>
              Call {site.phones[0].label}
            </a>
          </div>
        </div>
        <div className="about__picture">
          <img src={storyPhoto} loading="lazy" alt="Two elders smiling over coffee at home, one in a cane armchair and the other leaning on its back" />
        </div>
      </div>

      <div className="about__purpose wrap">
        <article className="about__vision">
          <div>
            <h2>Our vision</h2>
            <p>{about.vision}</p>
          </div>
          <img src={visionPhoto} loading="lazy" alt="Two elders laughing together, one reading on the swing and the other holding a tumbler of coffee" />
        </article>
        <article className="about__mission">
          <div>
            <h2>Our mission</h2>
            <p>{about.mission}</p>
          </div>
          <img src={missionPhoto} loading="lazy" alt="Five elders sitting together under a tree, talking and laughing" />
        </article>
      </div>

      <div className="about__facts wrap">
        <dl>
          {about.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <Link className="button button--outline" to="/#contact">
          Make an enquiry
        </Link>
      </div>
    </div>
  )
}
