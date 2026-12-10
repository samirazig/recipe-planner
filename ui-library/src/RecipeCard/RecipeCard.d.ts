import './RecipeCard.css';
import type { Meal } from '../Types/Types';
export interface RecipeCardProps {
    meal: Meal;
    onSelect?: (id: string) => void;
}
export default function RecipeCard({ meal, onSelect }: RecipeCardProps): import("react").JSX.Element;
//# sourceMappingURL=RecipeCard.d.ts.map