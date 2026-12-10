import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
const UNITS = ['л', 'шт', 'кг'];
const keyOf = (ing) => `${ing.name}-${ing.unit}`;
export const ShoppingList = ({ meals, bought, onToggle, onAdd, }) => {
    const [name, setName] = useState('');
    const [amount, setAmount] = useState(1);
    const [unit, setUnit] = useState('шт');
    //все ингредиенты в один плоский список
    const all = meals.flatMap((m) => m.ingredients);
    //складываем одинаковые (имя + единица)
    const merged = {};
    all.forEach((ing) => {
        const key = keyOf(ing);
        if (!merged[key]) {
            merged[key] = { ...ing };
        }
        else {
            merged[key].amount += ing.amount;
        }
    });
    const items = Object.values(merged);
    const handleAdd = () => {
        if (!name.trim() || amount <= 0)
            return;
        onAdd(name.trim(), amount, unit);
        setName('');
        setAmount(1);
        setUnit('шт');
    };
    return (_jsxs("div", { children: [_jsx("ul", { children: items.map((ing) => {
                    const key = keyOf(ing);
                    return (_jsxs("li", { children: [_jsx("input", { type: "checkbox", checked: bought.includes(key), onChange: () => onToggle(key) }), ing.name, ", ", ing.amount, " ", ing.unit] }, key));
                }) }), _jsxs("div", { children: [_jsx("input", { type: "text", placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435", value: name, onChange: (e) => setName(e.target.value) }), _jsx("input", { type: "number", min: 1, value: amount, onChange: (e) => setAmount(Number(e.target.value)) }), _jsx("select", { value: unit, onChange: (e) => setUnit(e.target.value), children: UNITS.map((u) => (_jsx("option", { value: u, children: u }, u))) }), _jsx("button", { onClick: handleAdd, children: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C" })] })] }));
};
