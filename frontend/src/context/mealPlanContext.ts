import { createContext, useContext } from 'react'

import type { Day, Eating, Ingredient, Meal, Unit } from '@my-app/ui-library'

export interface MealPlanValue {
  selected: Record<string, Meal>
  meals: Meal[]
  bought: string[]
  manual: Ingredient[]
  choice: (day: Day, eating: Eating, meal: Meal | null) => void
  toggleBought: (key: string) => void
  addManual: (name: string, amount: number, unit: Unit) => void
}

export const MealPlanContext = createContext<MealPlanValue | null>(null)

export function useMealPlan(): MealPlanValue {
  const value = useContext(MealPlanContext)

  if (!value) {
    throw new Error('useMealPlan должен вызываться внутри MealPlanProvider')
  }

  return value
}
