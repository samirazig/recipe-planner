import './RecipeCard.css'

import type { Meal } from '../Types/Types'

export interface RecipeCardProps {
  meal: Meal
  onSelect?: (id: string) => void
}

export default function RecipeCard({ meal, onSelect }: RecipeCardProps) {
  const total = meal.ingredients.length

  const handleClick = () => {
    if (onSelect) onSelect(meal.id)
  }

  return (
    <article className="recipe-card">
      <h3 className="recipe-card__title">{meal.name}</h3>
      <p className="recipe-card__meta">Ингредиентов: {total}</p>
      <ul className="recipe-card__list">
        {meal.ingredients.map((ing) => (
          <li key={ing.name}>
            {ing.name} — {ing.amount} {ing.unit}
          </li>
        ))}
      </ul>
      <button className="recipe-card__button" type="button" onClick={handleClick}>
        Открыть
      </button>
    </article>
  )
}
