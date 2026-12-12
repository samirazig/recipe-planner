import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

import App from './App'

describe('App', () => {
  it('на главной отображается приветствие и быстрые ссылки', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: /Добро пожаловать/ })).toBeInTheDocument()

    // «Календарь» встречается дважды (шапка + быстрые ссылки),
    // поэтому ограничиваем поиск содержимым <main>
    const main = screen.getByRole('main')
    expect(within(main).getByRole('link', { name: 'Календарь' })).toBeInTheDocument()
  })

  it('по маршруту /recipes открывается каталог рецептов', () => {
    render(
      <MemoryRouter initialEntries={['/recipes']}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Каталог рецептов' })).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(6)
  })

  it('по маршруту /calendar открывается календарь блюд', () => {
    render(
      <MemoryRouter initialEntries={['/calendar']}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Календарь блюд' })).toBeInTheDocument()
  })

  it('по маршруту /shopping открывается список покупок', () => {
    render(
      <MemoryRouter initialEntries={['/shopping']}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Список покупок' })).toBeInTheDocument()
    expect(screen.getByText(/Список пуст/)).toBeInTheDocument()
  })

  it('неизвестный маршрут показывает страницу 404', () => {
    render(
      <MemoryRouter initialEntries={['/unknown-page']}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: /404/ })).toBeInTheDocument()
  })
})