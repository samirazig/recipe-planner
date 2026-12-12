import React, { useState } from 'react'

import type { ShoppingItem, Unit } from '../Types/Types'

export interface ShoppingListProps {
  items: ShoppingItem[]
  checked: Record<string, boolean>
  onToggle: (key: string) => void
  onManualAdd: (name: string, amount: number, unit: Unit) => void
}

const UNITS: Unit[] = ['л', 'шт', 'кг']

export const ShoppingList: React.FC<ShoppingListProps> = ({
  items, checked, onToggle, onManualAdd,
}) => {
  const [name, setName] = useState('')
  const [amount, setAmount] = useState(1)
  const [unit, setUnit] = useState<Unit>('шт')

  const handleAdd = () => {
    if (!name.trim() || amount <= 0) return
    onManualAdd(name.trim(), amount, unit)
    setName('')
    setAmount(1)
    setUnit('шт')
  }

  return (
    <div>
      <ul>
        {items.map((item) => (
          <li key={item.key}>
            <input
              type="checkbox"
              checked={!!checked[item.key]}
              onChange={() => onToggle(item.key)}
            />
            {item.name}, {item.amount} {item.unit}
          </li>
        ))}
      </ul>

      <div>
        <input
          type="text"
          placeholder="Название"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          min={1}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
        <select value={unit} onChange={(e) => setUnit(e.target.value as Unit)}>
          {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
        </select>
        <button onClick={handleAdd} type="button">Добавить</button>
      </div>
    </div>
  )
}