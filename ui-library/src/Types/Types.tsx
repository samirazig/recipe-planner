export type Eating = 'breakfast' | 'lunch' | 'snack' | 'dinner';
export type Day = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday'| 'Friday' | 'Sunday' | 'Saturday' ;
export type Unit = 'л' | 'шт' | 'кг';
export type SlotKey = string

export interface Ingredient {
  name: string;
  amount: number;
  unit: Unit;
}

export interface Meal {
  name: string;
  id: string;
  ingredients: Ingredient[];
}

export interface ShoppingItem {
  key: string         
  name: string
  amount: number
  unit: Unit
  source: 'derived' | 'manual'
}

export interface ManualItem {
  id: string           
  name: string
  amount: number
  unit: Unit
}