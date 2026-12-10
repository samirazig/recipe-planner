import { ShoppingList } from '@my-app/ui-library'
import { Link } from 'react-router-dom'

import { useMealPlan } from '../../context/mealPlanContext'

export default function ShoppingPage() {
  const { selected, meals, bought, manual, toggleBought, addManual } = useMealPlan()

  const isEmpty = Object.keys(selected).length === 0 && manual.length === 0

  if (isEmpty) {
    return (
      <div>
        <h2>Список покупок</h2>
        <p>
          Список пуст. <Link to="/calendar">Назначьте блюда в календарь</Link>, чтобы
          сформировать список покупок.
        </p>
      </div>
    )
  }

  return (
    <div>
      <h2>Список покупок</h2>
      <ShoppingList
        meals={meals}
        bought={bought}
        onToggle={toggleBought}
        onAdd={addManual}
      />
    </div>
  )
}