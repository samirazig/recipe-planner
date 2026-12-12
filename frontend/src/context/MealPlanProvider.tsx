import { useReducer } from 'react'
import type { ReactNode } from 'react'

import {
  MealPlanContext,
  type MealPlanAction,
  type MealPlanState,
} from './mealPlanContext'

const initialState: MealPlanState = {
  slots: {},
  manualItems: [],
  checked: {},
}

function reducer(state: MealPlanState, action: MealPlanAction): MealPlanState {
  switch (action.type) {
  case 'assign':
    return {
      ...state,
      slots: { ...state.slots, [action.slotKey]: action.recipeId },
    }

  case 'clear': {
    const next = { ...state.slots }

    delete next[action.slotKey]

    return { ...state, slots: next }
  }

  case 'toggleChecked':
    return {
      ...state,
      checked: { ...state.checked, [action.key]: !state.checked[action.key] },
    }

  case 'addManualItem':
    return { ...state, manualItems: [...state.manualItems, action.item] }

  case 'removeManualItem':
    return {
      ...state,
      manualItems: state.manualItems.filter((i) => i.id !== action.id),
    }

  case 'reset':
    return initialState

  default:
    return state
  }
}

interface MealPlanProviderProps {
  children: ReactNode
}

export function MealPlanProvider({ children }: MealPlanProviderProps) {
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <MealPlanContext.Provider value={{ state, dispatch }}>
      {children}
    </MealPlanContext.Provider>
  )
}
export default MealPlanProvider