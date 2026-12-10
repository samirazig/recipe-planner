import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import './RecipeCard.css';
export default function RecipeCard({ meal, onSelect }) {
    const total = meal.ingredients.length;
    const handleClick = () => {
        if (onSelect)
            onSelect(meal.id);
    };
    return (_jsxs("article", { className: "recipe-card", children: [_jsx("h3", { className: "recipe-card__title", children: meal.name }), _jsxs("p", { className: "recipe-card__meta", children: ["\u0418\u043D\u0433\u0440\u0435\u0434\u0438\u0435\u043D\u0442\u043E\u0432: ", total] }), _jsx("ul", { className: "recipe-card__list", children: meal.ingredients.map((ing) => (_jsxs("li", { children: [ing.name, " \u2014 ", ing.amount, " ", ing.unit] }, ing.name))) }), _jsx("button", { className: "recipe-card__button", type: "button", onClick: handleClick, children: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C" })] }));
}
