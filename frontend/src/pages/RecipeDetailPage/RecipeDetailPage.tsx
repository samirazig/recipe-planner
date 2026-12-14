import { Card } from '@my-app/ui-library'
import { Link, useParams } from 'react-router-dom'

import { MEALS } from '../../data'
import NotFoundPage from '../NotFoundPage/NotFoundPage'

export default function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>()
  const meal = MEALS.find((m) => m.id === id)

  if (!meal) {
    return <NotFoundPage />
  }

  return (
    <div style={{ marginTop: '1rem' }}>
      <Link to="/recipes">← Назад в каталог</Link>
      <div style={{ marginTop: '1rem' }}>
        <Card title={meal.name}>
          <h3>Ингредиенты:</h3>
          <ul>
            {meal.ingredients.map((ing) => (
              <li key={ing.name}>
                {ing.name} — {ing.amount} {ing.unit}
              </li>
            ))}
          </ul>
          <p style={{ marginTop: '1rem', color: '#666' }}>
            Шаги приготовления пока не реализованы — добавятся после MVP.
          </p>
        </Card>
      </div>
    </div>
  )
}
