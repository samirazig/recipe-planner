import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div>
      <h2>Добро пожаловать в Recipe Planner!</h2>
      <p>Планируйте меню на неделю и автоматически формируйте список покупок из выбранных рецептов.</p>

      <section style={{ marginTop: '2rem' }}>
        <h3>Быстрые ссылки</h3>
        <ul>
          <li><Link to="/recipes">Каталог рецептов</Link> — выберите блюда</li>
          <li><Link to="/calendar">Календарь</Link> — составьте меню на неделю</li>
          <li><Link to="/shopping">Список покупок</Link> — что нужно купить</li>
        </ul>
      </section>
    </div>
  )
}
