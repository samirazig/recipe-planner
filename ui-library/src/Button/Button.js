import { jsx as _jsx } from "react/jsx-runtime";
import styles from './Button.module.css';
export const Button = ({ variant = 'primary', size = 'medium', disabled = false, type = 'button', onClick, children, }) => {
    const className = [
        styles.btn,
        styles[`btn--${variant}`],
        styles[`btn--${size}`],
        disabled ? styles.disabled : '',
    ].join(' ');
    return (_jsx("button", { className: className, disabled: disabled, onClick: onClick, type: type, children: children }));
};
