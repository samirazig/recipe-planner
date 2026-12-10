import { useState } from 'react'
import type { ReactNode } from 'react'

import { MealPlanContext } from './mealPlanContext'

import type { MealPlanValue } from './mealPlanContext'
import type { Day, Eating, Ingredient, Meal, Unit } from '@my-app/ui-library'

interface MealPlanProviderProps {
  children: ReactNode
}

export default function MealPlanProvider({ children }: MealPlanProviderProps) {
  const [selected, setSelected] = useState<Record<string, Meal>>({})
  const [bought, setBought] = useState<string[]>([])
  const [manual, setManual] = useState<Ingredient[]>([])

  const choice = (day: Day, eating: Eating, meal: Meal | null) => {
    const key = `${day}-${eating}`

    setSelected((prev) => {
      const next = { ...prev }

      if (meal) next[key] = meal
      else delete next[key]

      return next
    })
  }

  const toggleBought = (key: string) => {
    setBought((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key],
    )
  }

  const addManual = (name: string, amount: number, unit: Unit) => {
    setManual((prev) => [...prev, { name, amount, unit }])
  }

  const meals: Meal[] = [
    ...Object.values(selected),
    { id: 'manual', name: 'Добавлено вручную', ingredients: manual },
  ]

  const value: MealPlanValue = {
    selected,
    meals,
    bought,
    manual,
    choice,
    toggleBought,
    addManual,
  }

  return <MealPlanContext.Provider value={value}>{children}</MealPlanContext.Provider>
}
