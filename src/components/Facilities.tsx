import { facilities, meals } from '../content/site'
import { MealArt } from './MealArt'

export function Facilities() {
  return (
    <section className="facilities wrap" id="facilities">
      <div className="facilities__intro">
        <h2>Four vegetarian meals a day, and everything else looked after</h2>
      </div>
      <ul className="meals">
        {meals.map((meal) => (
          <li key={meal.id}>
            <MealArt id={meal.id} />
            <h3>{meal.name}</h3>
          </li>
        ))}
      </ul>
      <dl className="facilities__list">
        {facilities.map((f) => (
          <div key={f.name}>
            <dt>{f.name}</dt>
            <dd>{f.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
