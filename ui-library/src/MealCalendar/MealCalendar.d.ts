import React from 'react';
import { Eating, Day, Meal } from '../Types/Types';
export interface MealCalendarProps {
    day: Day[];
    eating: Eating[];
    meal: Meal[];
    selected?: Record<string, Meal>;
    choice: (day: Day, eating: Eating, meal: Meal | null) => void;
}
export declare const MealCalendar: React.FC<MealCalendarProps>;
//# sourceMappingURL=MealCalendar.d.ts.map