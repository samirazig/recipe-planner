import { createContext, useContext } from 'react'

import type { ManualItem, Meal, SlotKey, Unit } from '@my-app/ui-library'

export interface MealPlanState {
  slots: Record<SlotKey, string | null>
  manualItems: ManualItem[]
  checked: Record<string, boolean>
}

export type MealPlanAction =
  | { type: 'assign'; slotKey: SlotKey; recipeId: string }
  | { type: 'clear'; slotKey: SlotKey }
  | { type: 'toggleChecked'; key: string }
  | { type: 'addManualItem'; item: ManualItem }
  | { type: 'removeManualItem'; id: string }
  | { type: 'reset' }

export interface MealPlanContextValue {
  state: MealPlanState
  dispatch: React.Dispatch<MealPlanAction>
}

export const MealPlanContext = createContext<MealPlanContextValue | null>(null)

export function useMealPlan(): MealPlanContextValue {
  const ctx = useContext(MealPlanContext)

  if (!ctx) {
    throw new Error('useMealPlan должен вызываться внутри MealPlanProvider')
  }

  return ctx
}

export function useShoppingList() {
  const { state, dispatch } = useMealPlan()

  return {
    slots: state.slots,
    manualItems: state.manualItems,
    checked: state.checked,
    toggle: (key: string) => dispatch({ type: 'toggleChecked', key }),
    addManual: (name: string, amount: number, unit: Unit) =>
      dispatch({
        type: 'addManualItem',
        item: { id: crypto.randomUUID(), name, amount, unit },
      }),
    removeManual: (id: string) => dispatch({ type: 'removeManualItem', id }),
  }
}

export function useAssignedRecipes(
  recipes: Meal[],
): Record<SlotKey, Meal | null> {
  const { state } = useMealPlan()
  const byId = new Map(recipes.map((r) => [r.id, r]))
  const result: Record<SlotKey, Meal | null> = {}

  for (const [slotKey, recipeId] of Object.entries(state.slots)) {
    result[slotKey] = recipeId ? byId.get(recipeId) ?? null : null
  }

  return result
}