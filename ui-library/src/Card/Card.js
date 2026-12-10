import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import './Card.css';
export const Card = ({ title, children, className = '' }) => {
    return (_jsxs("div", { className: `card ${className}`, children: [title && _jsx("h3", { className: "card__title", children: title }), _jsx("div", { className: "card__content", children: children })] }));
};
