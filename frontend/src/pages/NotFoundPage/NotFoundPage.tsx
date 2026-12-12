import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', marginTop: '4rem' }}>
      <h2>404 — Страница не найдена</h2>
      <p>Такого рецепта или раздела не существует.</p>
      <Link to="/">Вернуться на главную</Link>
    </div>
  )
}
