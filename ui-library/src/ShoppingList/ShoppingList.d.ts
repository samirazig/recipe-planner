import React from 'react';
import { Meal, Unit } from '../Types/Types';
export interface ShoppingListProps {
    meals: Meal[];
    bought: string[];
    onToggle: (key: string) => void;
    onAdd: (name: string, amount: number, unit: Unit) => void;
}
export declare const ShoppingList: React.FC<ShoppingListProps>;
//# sourceMappingURL=ShoppingList.d.ts.map