import { render, screen, fireEvent } from '@testing-library/react'

import { ShoppingList } from './ShoppingList'

import type { ShoppingItem } from '../Types/Types'

const ITEMS: ShoppingItem[] = [
  { key: 'derived:яйца|шт', name: 'яйца', amount: 5, unit: 'шт', source: 'derived' },
  { key: 'derived:молоко|л', name: 'молоко', amount: 1, unit: 'л', source: 'derived' },
  { key: 'derived:молоко|кг', name: 'молоко', amount: 1, unit: 'кг', source: 'derived' },
]

describe('ShoppingList', () => {
  it('пустой список — нет элементов', () => {
    render(
      <ShoppingList items={[]} checked={{}} onToggle={jest.fn()} onManualAdd={jest.fn()} />,
    )
    expect(screen.queryAllByRole('listitem')).toHaveLength(0)
  })

  it('рендерит переданные items как есть', () => {
    render(
      <ShoppingList items={ITEMS} checked={{}} onToggle={jest.fn()} onManualAdd={jest.fn()} />,
    )
    expect(screen.getByText(/яйца, 5 шт/)).toBeTruthy()
    expect(screen.getByText(/молоко, 1 л/)).toBeTruthy()
    expect(screen.getByText(/молоко, 1 кг/)).toBeTruthy()
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
  })

  it('отмечает чекбокс, если ключ есть в checked, и вызывает onToggle', () => {
    const onToggle = jest.fn()

    render(
      <ShoppingList
        items={ITEMS}
        checked={{ 'derived:яйца|шт': true }}
        onToggle={onToggle}
        onManualAdd={jest.fn()}
      />,
    )
    const boxes = screen.getAllByRole('checkbox') as HTMLInputElement[]

    expect(boxes[0].checked).toBe(true)
    expect(boxes[1].checked).toBe(false)

    fireEvent.click(boxes[1])
    expect(onToggle).toHaveBeenCalledWith('derived:молоко|л')
  })

  it('добавление вызывает onManualAdd и очищает поля', () => {
    const onManualAdd = jest.fn()

    render(
      <ShoppingList items={[]} checked={{}} onToggle={jest.fn()} onManualAdd={onManualAdd} />,
    )
    const name = screen.getByPlaceholderText('Название') as HTMLInputElement

    fireEvent.change(name, { target: { value: '  хлеб ' } })
    fireEvent.change(screen.getByRole('spinbutton'), { target: { value: '2' } })
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'кг' } })
    fireEvent.click(screen.getByText('Добавить'))

    expect(onManualAdd).toHaveBeenCalledWith('хлеб', 2, 'кг')
    expect(name.value).toBe('')
  })

  it('не добавляет при пустом названии или количестве <= 0', () => {
    const onManualAdd = jest.fn()

    render(
      <ShoppingList items={[]} checked={{}} onToggle={jest.fn()} onManualAdd={onManualAdd} />,
    )

    // пустое название
    fireEvent.click(screen.getByText('Добавить'))

    // количество 0
    fireEvent.change(screen.getByPlaceholderText('Название'), { target: { value: 'хлеб' } })
    fireEvent.change(screen.getByRole('spinbutton'), { target: { value: '0' } })
    fireEvent.click(screen.getByText('Добавить'))

    expect(onManualAdd).not.toHaveBeenCalled()
  })
})