import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div style={{ padding: '2rem 0', textAlign: 'center' }}>
      <h2>404 — страница не найдена</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
        Такой страницы нет. Возможно, вы перешли по устаревшей ссылке.
      </p>
      <p>
        <Link to="/">На главную</Link>
        {' · '}
        <Link to="/recipes">В каталог рецептов</Link>
      </p>
    </div>
  )
}