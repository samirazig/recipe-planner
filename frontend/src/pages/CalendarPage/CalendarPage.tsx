import { MealCalendar } from '@my-app/ui-library'

import { useMealPlan } from '../../context/mealPlanContext'
import { DAYS, EATINGS, MEALS } from '../../data'

export default function CalendarPage() {
  const { selected, choice } = useMealPlan()

  return (
    <div>
      <h2>Календарь блюд</h2>
      <MealCalendar
        day={DAYS}
        eating={EATINGS}
        meal={MEALS}
        selected={selected}
        choice={choice}
      />
    </div>
  )
}