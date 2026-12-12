import './RecipeCard.css'

import type { Meal } from '../Types/Types'

export interface RecipeCardProps {
  recipe: Meal
  onSelect?: (id: string) => void
}

export default function RecipeCard({ recipe, onSelect }: RecipeCardProps) {
  const total = recipe.ingredients.length

  const handleClick = () => {
    if (onSelect) onSelect(recipe.id)
  }

  return (
    <article className="recipe-card">
      <h3 className="recipe-card__title">{recipe.name}</h3>
      <p className="recipe-card__meta">Ингредиентов: {total}</p>
      <ul className="recipe-card__list">
        {recipe.ingredients.map((ing) => (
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
