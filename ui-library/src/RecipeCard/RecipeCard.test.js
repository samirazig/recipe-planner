import { jsx as _jsx } from "react/jsx-runtime";
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RecipeCard from './RecipeCard';
const MEAL = {
    id: '1',
    name: 'Омлет',
    ingredients: [
        { name: 'яйца', amount: 3, unit: 'шт' },
        { name: 'молоко', amount: 1, unit: 'л' },
    ],
};
describe('RecipeCard', () => {
    it('отображает название блюда', () => {
        render(_jsx(RecipeCard, { meal: MEAL }));
        expect(screen.getByText('Омлет')).toBeInTheDocument();
    });
    it('показывает количество ингредиентов', () => {
        render(_jsx(RecipeCard, { meal: MEAL }));
        expect(screen.getByText('Ингредиентов: 2')).toBeInTheDocument();
    });
    it('перечисляет ингредиенты с количеством и единицей', () => {
        render(_jsx(RecipeCard, { meal: MEAL }));
        expect(screen.getByText(/яйца — 3 шт/)).toBeInTheDocument();
        expect(screen.getByText(/молоко — 1 л/)).toBeInTheDocument();
    });
    it('вызывает onSelect с id блюда при нажатии', async () => {
        const user = userEvent.setup();
        const onSelect = jest.fn();
        render(_jsx(RecipeCard, { meal: MEAL, onSelect: onSelect }));
        await user.click(screen.getByRole('button', { name: 'Открыть' }));
        expect(onSelect).toHaveBeenCalledWith('1');
    });
    it('не падает при нажатии без onSelect', async () => {
        const user = userEvent.setup();
        render(_jsx(RecipeCard, { meal: MEAL }));
        await user.click(screen.getByRole('button', { name: 'Открыть' }));
        expect(screen.getByText('Омлет')).toBeInTheDocument();
    });
});
