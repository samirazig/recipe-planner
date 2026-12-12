import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'

import ShoppingPage from './ShoppingPage'
import { MealPlanProvider } from '../../context/MealPlanProvider'

function renderPage() {
  return render(
    <MealPlanProvider>
      <MemoryRouter>
        <ShoppingPage />
      </MemoryRouter>
    </MealPlanProvider>,
  )
}

describe('ShoppingPage', () => {
  it('пустое состояние со ссылкой на календарь', () => {
    renderPage()

    expect(screen.getByText(/Список пуст/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /календар/i })).toBeInTheDocument()
  })

  it('ручное добавление увеличивает список и итог', async () => {
    renderPage()

    await userEvent.type(screen.getByPlaceholderText('Название'), 'соль')
    await userEvent.click(screen.getByText('Добавить'))

    expect(screen.getByText(/соль, 1 шт/)).toBeInTheDocument()
    expect(screen.getByText(/Осталось купить 1 из 1/)).toBeInTheDocument()
  })

  it('чекбокс переключает «куплено» и уменьшает остаток', async () => {
    renderPage()

    await userEvent.type(screen.getByPlaceholderText('Название'), 'соль')
    await userEvent.click(screen.getByText('Добавить'))

    const checkbox = screen.getByRole('checkbox')

    await userEvent.click(checkbox)

    expect(checkbox).toBeChecked()
    expect(screen.getByText(/Осталось купить 0 из 1/)).toBeInTheDocument()
  })
})