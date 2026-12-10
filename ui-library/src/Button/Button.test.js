import { jsx as _jsx } from "react/jsx-runtime";
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';
describe('Button', () => {
    test('renders children', () => {
        render(_jsx(Button, { children: "Click me" }));
        expect(screen.getByText('Click me')).toBeInTheDocument();
    });
    test('calls onClick when clicked', () => {
        const handleClick = jest.fn();
        render(_jsx(Button, { onClick: handleClick, children: "Click me" }));
        fireEvent.click(screen.getByText('Click me'));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });
    test('is disabled when disabled prop is true', () => {
        render(_jsx(Button, { disabled: true, children: "Click me" }));
        expect(screen.getByText('Click me')).toBeDisabled();
    });
    test('applies correct variant class', () => {
        const { container } = render(_jsx(Button, { variant: "secondary", children: "Click me" }));
        expect(container.firstChild).toHaveClass('btn--secondary');
    });
    test('applies correct size class', () => {
        const { container } = render(_jsx(Button, { size: "large", children: "Click me" }));
        expect(container.firstChild).toHaveClass('btn--large');
    });
});
