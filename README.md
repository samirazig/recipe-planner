# Recipe Planner

Планировщик рецептов и списков покупок с календарём блюд.

Приложение позволяет собрать меню на неделю, назначив блюда на завтрак, обед, перекус и ужин,
и автоматически получить из этого меню список покупок с просуммированными ингредиентами.

## Стек

- React 19, React Router 7, TypeScript
- Vite 7
- Jest 30 + Testing Library
- ESLint 9 (2 пробела, без `;`, без `any` и `var`)

## Структура

```
recipe-planner/
├── frontend/      # основное приложение: роутинг, страницы, данные
├── ui-library/    # библиотека компонентов @my-app/ui-library
├── screenshots/   # примеры работы приложения
├── architecture.md
├── mvp.md
└── README.md
```

Подробнее о проектах, компонентах и маршрутах — в [architecture.md](architecture.md).
Функциональные требования и границы первой версии — в [mvp.md](mvp.md).

## Установка и запуск

Нужен Node.js 20 или новее.

Сначала собираем библиотеку компонентов:

```sh
cd ui-library
npm install
npm run build
```

Затем запускаем приложение:

```sh
cd ../frontend
npm install
npm run dev
```

Приложение откроется на `http://localhost:5173`.

Если вы меняете компоненты библиотеки, во втором терминале держите:

```sh
cd ui-library
npm run dev
```

## Скрипты

В каждом из проектов (`frontend/`, `ui-library/`) доступны одинаковые команды:

| Команда | Действие |
|---|---|
| `npm run dev` | Режим разработки |
| `npm run build` | Сборка |
| `npm run lint` | Проверка ESLint |
| `npm run lint:fix` | Автоисправление |
| `npm run test` | Тесты |
| `npm run test:coverage` | Тесты с покрытием |

## Разделы приложения

| Маршрут | Раздел |
|---|---|
| `/` | Главная |
| `/recipes` | Каталог рецептов |
| `/recipes/:id` | Карточка рецепта |
| `/calendar` | Календарь блюд на неделю |
| `/shopping` | Список покупок |

## Скриншоты

Каталог рецептов:

![Каталог рецептов](screenshots/recipes.png)

Карточка рецепта с ингредиентами:

![Карточка рецепта](screenshots/recipe-detail.png)

Календарь блюд с назначенным меню на неделю:

![Календарь блюд](screenshots/calendar-page.png)

Пустой календарь до назначения блюд:

![Пустой календарь](screenshots/calendar-empty.png)

Список покупок, сформированный из меню:

![Список покупок](screenshots/shopping-page.png)

Отметки о покупке и итоговое количество:

![Отметки о покупке](screenshots/shopping-checked.png)

![Итоги списка покупок](screenshots/shopping-sum.png)
