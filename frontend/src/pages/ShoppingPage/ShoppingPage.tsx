import { ShoppingList } from '@my-app/ui-library'
import { Link } from 'react-router-dom'

import { useShoppingList } from '../../context/mealPlanContext'
import { MEALS } from '../../data'
import { aggregate, remainingCount } from '../../domain/shopping'

export default function ShoppingPage() {
  const { slots, manualItems, checked, toggle, addManual } = useShoppingList()

  const items = aggregate(slots, MEALS, manualItems)
  const { left, total } = remainingCount(items, checked)

  return (
    <div>
      <h2>Список покупок</h2>
      {total === 0 ? (
        <p>
          Список пуст. <Link to="/calendar">Назначьте блюда в календарь</Link>, чтобы
          сформировать список покупок, или добавьте позицию вручную ниже.
        </p>
      ) : (
        <p>Осталось купить {left} из {total}</p>
      )}
      <ShoppingList
        items={items}
        checked={checked}
        onToggle={toggle}
        onManualAdd={addManual}
      />
    </div>
  )
}