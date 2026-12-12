import { aggregate, derivedKey, manualKey, remainingCount } from './shopping'

import type { Meal } from '@my-app/ui-library'

const omelet: Meal = {
  id: '1',
  name: 'Омлет',
  ingredients: [
    { name: 'яйца', amount: 3, unit: 'шт' },
    { name: 'молоко', amount: 1, unit: 'л' },
  ],
}

const eggs: Meal = {
  id: '2',
  name: 'Яичница',
  ingredients: [
    { name: 'яйца', amount: 2, unit: 'шт' },
    { name: 'молоко', amount: 1, unit: 'кг' },
  ],
}

const RECIPES = [omelet, eggs]

describe('aggregate', () => {
  it('пустой вход — пустой список', () => {
    expect(aggregate({}, RECIPES, [])).toEqual([])
  })

  it('суммирует одинаковые (name, unit)', () => {
    const result = aggregate(
      { 'Monday-breakfast': '1', 'Monday-lunch': '2' },
      RECIPES,
    )
    const eggsItem = result.find((i) => i.name === 'яйца')

    expect(eggsItem?.amount).toBe(5)
    expect(eggsItem?.unit).toBe('шт')
  })

  it('разные единицы остаются отдельными строками', () => {
    const result = aggregate(
      { 'Monday-breakfast': '1', 'Monday-lunch': '2' },
      RECIPES,
    )
    const milk = result.filter((i) => i.name === 'молоко')

    expect(milk).toHaveLength(2)
    expect(milk.map((m) => m.unit).sort()).toEqual(['кг', 'л'])
  })

  it('регистр и пробелы нормализуются', () => {
    const a: Meal = { id: 'a', name: 'A', ingredients: [{ name: ' Мука ', amount: 1, unit: 'кг' }] }
    const b: Meal = { id: 'b', name: 'B', ingredients: [{ name: 'мука', amount: 0.5, unit: 'кг' }] }
    const result = aggregate({ s1: 'a', s2: 'b' }, [a, b])

    expect(result).toHaveLength(1)
    expect(result[0].amount).toBe(1.5)
    expect(result[0].key).toBe('derived:мука|кг')
  })

  it('округляет до 2 знаков', () => {
    const a: Meal = { id: 'a', name: 'A', ingredients: [{ name: 'соль', amount: 0.1, unit: 'кг' }] }
    const b: Meal = { id: 'b', name: 'B', ingredients: [{ name: 'соль', amount: 0.2, unit: 'кг' }] }
    const result = aggregate({ s1: 'a', s2: 'b' }, [a, b])

    expect(result[0].amount).toBe(0.3) // а не 0.30000000000000004
  })

  it('ручные позиции идут отдельно от derived', () => {
    const result = aggregate(
      { 'Monday-breakfast': '1' },
      RECIPES,
      [{ id: 'm1', name: 'соль', amount: 1, unit: 'кг' }],
    )
    const manual = result.find((i) => i.source === 'manual')

    expect(manual?.key).toBe('manual:m1')
    expect(manual?.name).toBe('соль')
  })

  it('слот с null или неизвестным id пропускается', () => {
    const result = aggregate(
      { a: null, b: 'nonexistent', c: '1' },
      RECIPES,
    )

    expect(result.length).toBeGreaterThan(0)
    expect(result.every((i) => i.source === 'derived')).toBe(true)
  })

  it('derivedKey и manualKey дают стабильные ключи', () => {
    expect(derivedKey(' Мука ', 'кг')).toBe('derived:мука|кг')
    expect(manualKey('abc')).toBe('manual:abc')
  })
})

describe('remainingCount', () => {
  const items = [
    { key: 'k1', name: 'a', amount: 1, unit: 'шт' as const, source: 'derived' as const },
    { key: 'k2', name: 'b', amount: 2, unit: 'шт' as const, source: 'derived' as const },
    { key: 'k3', name: 'c', amount: 3, unit: 'шт' as const, source: 'derived' as const },
  ]

  it('всё не куплено', () => {
    expect(remainingCount(items, {})).toEqual({ left: 3, total: 3 })
  })

  it('часть куплена', () => {
    expect(remainingCount(items, { k1: true, k3: true })).toEqual({ left: 1, total: 3 })
  })

  it('всё куплено', () => {
    const checked = { k1: true, k2: true, k3: true }

    expect(remainingCount(items, checked)).toEqual({ left: 0, total: 3 })
  })
})