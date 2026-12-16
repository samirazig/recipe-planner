import { Link, Outlet } from 'react-router-dom'

import './Layout.css'

export default function Layout() {
  return (
    <div className="layout">
      <header className="layout-header">
        <h1>Recipe Planner</h1>
        <nav>
          <Link to="/">Главная</Link>
          <Link to="/recipes">Рецепты</Link>
          <Link to="/calendar">Календарь</Link>
          <Link to="/shopping">Покупки</Link>
        </nav>
      </header>
      <main className="layout-main">
        <Outlet />
      </main>
      <footer className="layout-footer">
        <p>Recipe Planner — планировщик меню и списков покупок, 2026</p>
      </footer>
    </div>
  )
}
