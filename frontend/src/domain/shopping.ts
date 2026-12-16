import type { ManualItem, Meal, SlotKey, ShoppingItem, Unit } from '@my-app/ui-library'

const round2 = (n: number): number => Math.round(n * 100) / 100

export const derivedKey = (name: string, unit: Unit): string =>
  `derived:${name.trim().toLowerCase()}|${unit}`

export const manualKey = (id: string): string => `manual:${id}`

interface Bucket {
  name: string
  unit: Unit
  amount: number
}

export function aggregate(
  slots: Record<SlotKey, string | null>,
  recipes: Meal[],
  manualItems: ManualItem[] = [],
): ShoppingItem[] {
  const byId = new Map(recipes.map((r) => [r.id, r]))
  const buckets = new Map<string, Bucket>()

  // 1. ингредиенты из назначенных рецептов
  for (const recipeId of Object.values(slots)) {
    if (!recipeId) continue

    const recipe = byId.get(recipeId)

    if (!recipe) continue

    for (const ing of recipe.ingredients) {
      const key = derivedKey(ing.name, ing.unit)
      const existing = buckets.get(key)

      if (existing) {
        existing.amount = round2(existing.amount + ing.amount)
      } else {
        buckets.set(key, {
          name: ing.name.trim(),
          unit: ing.unit,
          amount: round2(ing.amount),
        })
      }
    }
  }

  const derived: ShoppingItem[] = [...buckets.entries()].map(([key, b]) => ({
    key,
    name: b.name,
    amount: b.amount,
    unit: b.unit,
    source: 'derived',
  }))

  // 2. ручные позиции — отдельными строками, не смешиваются с derived
  const manual: ShoppingItem[] = manualItems.map((m) => ({
    key: manualKey(m.id),
    name: m.name.trim(),
    amount: round2(m.amount),
    unit: m.unit,
    source: 'manual',
  }))

  return [...derived, ...manual]
}

export function remainingCount(
  items: ShoppingItem[],
  checked: Record<string, boolean>,
): { left: number; total: number } {
  const total = items.length
  const left = items.filter((i) => !checked[i.key]).length

  return { left, total }
}