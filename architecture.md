# Архитектура приложения «Recipe Planner»

Планировщик рецептов и списков покупок с календарём блюд.
Курсовой проект, лабораторная работа 5 — каркас и проектирование.

## 1. Структура проекта

Репозиторий содержит два независимых npm-проекта.

| Проект | Папка | Имя пакета | Назначение |
|---|---|---|---|
| Основное приложение | `frontend/` | `frontend` | Роутинг, страницы, состояние приложения, демонстрационные данные |
| Библиотека общих компонентов | `ui-library/` | `@my-app/ui-library` | Переиспользуемые UI-компоненты, типы доменной модели, стили |

### 1.1. `frontend/`

```
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   └── Layout/            # общий каркас страниц, навигация
│   │       ├── Layout.tsx
│   │       └── Layout.css
│   ├── pages/
│   │   ├── HomePage/          # главная
│   │   ├── RecipesPage/       # каталог рецептов
│   │   ├── RecipeDetailPage/  # карточка рецепта, параметр :id
│   │   ├── CalendarPage/      # календарь блюд
│   │   ├── ShoppingPage/      # список покупок
│   │   └── NotFoundPage/      # 404
│   ├── data.ts                # демонстрационный каталог блюд
│   ├── App.tsx                # описание маршрутов
│   ├── main.tsx               # точка входа, BrowserRouter
│   ├── index.css
│   └── setupTests.ts
├── eslint.config.js
├── jest.config.ts
├── tsconfig.json
├── vite.config.ts
└── package.json
```

### 1.2. `ui-library/`

```
ui-library/
├── src/
│   ├── Button/                # кнопка
│   ├── Card/                  # карточка-контейнер
│   ├── MealCalendar/          # календарь блюд
│   ├── ShoppingList/          # список покупок
│   ├── RecipeCard/            # карточка рецепта (новое в лабе 5)
│   ├── Types/                 # доменные типы
│   ├── index.ts               # публичный API библиотеки
│   └── setupTests.ts
├── eslint.config.js
├── jest.config.ts
├── tsconfig.json
├── vite.config.ts
└── package.json
```

## 2. Связь основного приложения с библиотекой

`frontend` подключает библиотеку как зависимость в `package.json`:

```json
"dependencies": {
  "@my-app/ui-library": "file:../ui-library",
  "react": "^19.3.0",
  "react-dom": "^19.3.0",
  "react-router-dom": "^7.18.0"
}
```

Импорт — только по имени пакета, относительные пути к исходникам библиотеки запрещены:

```tsx
import { Button, Card, MealCalendar, RecipeCard, ShoppingList } from '@my-app/ui-library'
import type { Day, Eating, Ingredient, Meal, Unit } from '@my-app/ui-library'
import '@my-app/ui-library/style.css'
```

Библиотека собирается в `dist/` (`main` и `types` в `package.json` указывают на `dist/index.js` и `dist/index.d.ts`), поэтому порядок запуска:

1. `cd ui-library && npm install && npm run build`
2. `cd frontend && npm install && npm run dev`

Для разработки библиотеки удобно держать отдельный терминал с `npm run dev` в `ui-library` — это `vite build --watch`, пересборка при изменениях.

## 3. Используемые библиотеки

Версии не ниже версий примера лабораторной работы 4.

| Библиотека | Версия | Проект | Назначение |
|---|---|---|---|
| react | ^19.3.0 | оба | UI-библиотека |
| react-dom | ^19.3.0 | оба | Рендеринг в DOM |
| react-router-dom | ^7.18.0 | frontend | Маршрутизация |
| vite | ^7.1.11 / ^7.1.7 | frontend / ui-library | Сборка и dev-сервер |
| @vitejs/plugin-react | ^5.0.4 | оба | React-плагин для Vite |
| vite-plugin-dts | ^5.1.2 | ui-library | Генерация .d.ts |
| typescript | ~5.9.3 | оба | Язык разработки |
| typescript-eslint | ^8.45.0 | оба | Типизированные правила ESLint |
| eslint | ^9.36.0 | оба | Линтер |
| @eslint/js | ^9.36.0 | оба | Базовые конфиги ESLint |
| eslint-plugin-react | ^7.37.5 | оба | Правила React |
| eslint-plugin-react-hooks | ^7.1.1 | оба | Правила хуков |
| eslint-plugin-react-refresh | ^0.5.7 | оба | Правила HMR |
| eslint-plugin-import | ^2.32.0 | оба | Порядок импортов |
| globals | ^17.13.0 | frontend | Глобальные переменные окружения |
| jest | ^30.2.0 | оба | Тест-раннер |
| jest-environment-jsdom | ^30.2.0 | оба | DOM-окружение для тестов |
| ts-jest | ^29.4.5 | оба | Транспиляция TS в тестах |
| @testing-library/react | ^16.3.0 | оба | Рендер компонентов в тестах |
| @testing-library/jest-dom | ~6.9.1 | оба | DOM-матчеры |
| @testing-library/user-event | ^14.6.1 | оба | Пользовательские сценарии |
| identity-obj-proxy | ^3.0.0 | оба | Мок CSS-модулей |
| @types/react, @types/react-dom | ^19.3.0 | оба | Типы React |
| @types/jest | ^30.0.0 | оба | Типы Jest |
| @types/node | ^26.6.4 | frontend | Типы Node |

## 4. Компоненты библиотеки `@my-app/ui-library`

| Компонент | Назначение | Статус |
|---|---|---|
| `Button` | Кнопка с вариантами оформления, поддерживает `disabled` | из лабы 4 |
| `Card` | Контейнер-карточка с заголовком и содержимым | из лабы 4 |
| `MealCalendar` | Сетка «дни недели × приёмы пищи», выбор блюда на слот | из лабы 4 |
| `ShoppingList` | Список покупок: агрегация ингредиентов, отметки о покупке, ручное добавление | из лабы 4 |
| `RecipeCard` | Карточка рецепта для каталога: название, состав, действие «Открыть» | новое в лабе 5 |
| `Types` | Типы `Day`, `Eating`, `Meal`, `Ingredient`, `Unit` | из лабы 4 |

`RecipeCard` не зависит от роутера: он принимает `meal: Meal` и `onSelect: (id: string) => void`, а переход выполняет страница через `useNavigate`.

## 5. Компоненты основного приложения

| Компонент / страница | Назначение |
|---|---|
| `Layout` | Общий каркас: шапка с навигацией, `Outlet`, подвал |
| `HomePage` | Обзор возможностей, быстрые ссылки на разделы, сводка по текущему меню |
| `RecipesPage` | Каталог рецептов: сетка `RecipeCard` |
| `RecipeDetailPage` | Карточка рецепта по `:id`: состав, шаги, действие «В календарь» |
| `CalendarPage` | Календарь блюд на неделю на основе `MealCalendar` |
| `ShoppingPage` | Список покупок на основе `ShoppingList` |
| `NotFoundPage` | Заглушка для неизвестного маршрута |

## 6. Маршрутизация

Роутер: `BrowserRouter` + `Routes`. Все страницы вложены в `Layout` — он отображает навигацию и `Outlet`.

| Маршрут | Страница | Параметры | Вложенность |
|---|---|---|---|
| `/` | `HomePage` | — | дочерний к `Layout` |
| `/recipes` | `RecipesPage` | — | дочерний к `Layout` |
| `/recipes/:id` | `RecipeDetailPage` | `id` — идентификатор блюда | дочерний к `Layout` |
| `/calendar` | `CalendarPage` | — | дочерний к `Layout` |
| `/shopping` | `ShoppingPage` | — | дочерний к `Layout` |
| `*` | `NotFoundPage` | — | дочерний к `Layout` |

Схема:

```
/                   Layout
├── (index)         HomePage
├── recipes         RecipesPage
│   └── :id         RecipeDetailPage
├── calendar        CalendarPage
├── shopping        ShoppingPage
└── *               NotFoundPage
```

Защищённых маршрутов в MVP нет: авторизация не предусмотрена, все страницы доступны.
`RecipeDetailPage` валидирует параметр `id`: если блюдо не найдено, отображается `NotFoundPage` с сообщением, а не пустая страница.

Состояние меню и списка покупок хранится в состоянии приложения (`useState` на уровне маршрутов через общий контекст либо в `App.tsx`) и сбрасывается при перезагрузке — сохранение на сервере вынесено за границы MVP.