import React from 'react'

import './MealCalendar.css'
import type { Eating, Day, Meal, SlotKey } from '../Types/Types'

export interface MealCalendarProps {
  day: Day[]
  eating: Eating[]
  recipes: Meal[]
  slots: Record<SlotKey, string | null>
  onAssign: (slotKey: SlotKey, recipeId: string) => void
  onClear: (slotKey: SlotKey) => void
}

export const MealCalendar: React.FC<MealCalendarProps> = ({
  day, eating, recipes, slots, onAssign, onClear,
}) => {
  const handleChange = (slotKey: SlotKey, value: string) => {
    if (value === '') {
      onClear(slotKey)
    } else {
      onAssign(slotKey, value)
    }
  }

  return (
    <table className="meal-calendar">
      <thead>
        <tr>
          <th></th>
          {day.map((d) => (
            <th key={d}>{d}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {eating.map((eat) => (
          <tr key={eat}>
            <th>{eat}</th>
            {day.map((d) => {
              const slotKey = `${d}-${eat}` as SlotKey
              const current = slots[slotKey] ?? ''

              return (
                <td key={slotKey}>
                  <select
                    value={current}
                    onChange={(event) => handleChange(slotKey, event.target.value)}
                  >
                    <option value="">— не выбрано —</option>
                    {recipes.map((m) => (
                      <option key={m.id} value={m.id}>{m.name}</option>
                    ))}
                  </select>
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}