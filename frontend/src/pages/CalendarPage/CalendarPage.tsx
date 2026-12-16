import { MealCalendar } from '@my-app/ui-library'

import { useMealPlan } from '../../context/mealPlanContext'
import { DAYS, EATINGS, MEALS } from '../../data'

export default function CalendarPage() {
  const { state, dispatch } = useMealPlan()

  return (
    <div>
      <h2>Календарь блюд</h2>
      <MealCalendar
        day={DAYS}
        eating={EATINGS}
        recipes={MEALS}
        slots={state.slots}
        onAssign={(slotKey, recipeId) =>
          dispatch({ type: 'assign', slotKey, recipeId })
        }
        onClear={(slotKey) => dispatch({ type: 'clear', slotKey })}
      />
    </div>
  )
}