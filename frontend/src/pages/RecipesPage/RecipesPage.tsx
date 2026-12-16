import { RecipeCard } from '@my-app/ui-library'
import { useNavigate } from 'react-router-dom'

import { MEALS } from '../../data'

export default function RecipesPage() {
  const navigate = useNavigate()

  const handleSelect = (id: string) => {
    navigate(`/recipes/${id}`)
  }

  return (
    <div>
      <h2>Каталог рецептов</h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '1rem',
          marginTop: '1rem',
        }}
      >
        {MEALS.map((meal) => (
          <RecipeCard key={meal.id} recipe={meal} onSelect={handleSelect} />
        ))}
      </div>
    </div>
  )
}
