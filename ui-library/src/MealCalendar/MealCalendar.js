import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const MealCalendar = ({ day, eating, meal, selected, choice, }) => {
    const handleChange = (d, eat, value) => {
        const found = meal.find((m) => m.id === value);
        choice(d, eat, found ?? null);
    };
    return (_jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", {}), day.map((d) => (_jsx("th", { children: d }, d)))] }) }), _jsx("tbody", { children: eating.map((eat) => (_jsxs("tr", { children: [_jsx("th", { children: eat }), day.map((d) => {
                            const day_meal = `${d}-${eat}`;
                            return (_jsx("td", { children: _jsxs("select", { value: selected?.[day_meal]?.id ?? '', onChange: (event) => handleChange(d, eat, event.target.value), children: [_jsx("option", { value: "", children: "\u2014 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u043E \u2014" }), meal.map((m) => (_jsx("option", { value: m.id, children: m.name }, m.id)))] }) }, d));
                        })] }, eat))) })] }));
};
