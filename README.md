# Recipe Planner

Планировщик рецептов и списков покупок с календарём блюд.

Приложение позволяет собрать меню на неделю, назначив блюда на завтрак, обед, перекус и ужин,
и автоматически получить из этого меню список покупок с просуммированными ингредиентами.

## История версий

- **ЛР5** — каркас приложения: UI-библиотека `@my-app/ui-library`, страницы и маршруты, начальный слой состояния.
- **ЛР6** — рабочий MVP: агрегация ингредиентов, ручные позиции, отметки «куплено», обработка ошибок 404,
  единая тема оформления, тесты и покрытие ≥ 90 %.

## Стек

- React 19, React Router 7, TypeScript
- Vite 7
- Jest 30 + Testing Library
- ESLint 9 (2 пробела, без `;`, без `any` и `var`)
- Google Fonts: `Playfair Display` (заголовки), `Nunito` (текст)

## Структура
recipe-planner/
├── frontend/ # приложение: роутинг, страницы, контекст, домен
├── ui-library/ # библиотека компонентов @my-app/ui-library
├── screenshots/ # примеры работы приложения
├── architecture.md
├── mvp.md
└── README.md

text

Подробнее о проектах, компонентах и маршрутах — в [architecture.md](architecture.md).
Функциональные требования и границы первой версии — в [mvp.md](mvp.md).

## Установка и запуск

Нужен Node.js 20 или новее.

Сначала собираем библиотеку компонентов:

```sh
cd ui-library
npm install
npm run build
Затем запускаем приложение:

sh
cd ../frontend
npm install
npm run dev
Приложение откроется на http://localhost:5173.

Если вы меняете компоненты библиотеки, во втором терминале держите:

sh
cd ui-library
npm run dev
Скрипты

В каждом из проектов (frontend/, ui-library/) доступны одинаковые команды:

Команда	Действие
npm run dev	Режим разработки
npm run build	Сборка
npm run lint	Проверка ESLint
npm run lint:fix	Автоисправление
npm run test	Тесты
npm run test:coverage	Тесты с покрытием
Разделы приложения

Маршрут	Раздел
/	Главная
/recipes	Каталог рецептов
/recipes/:id	Карточка рецепта
/calendar	Календарь блюд на неделю
/shopping	Список покупок
Критерии MVP

№	Критерий	Статус
A1	Назначить блюдо в слот календаря	✅
A2	Снять блюдо из слота	✅
A3	Агрегация ингредиентов в единый список	✅
A4	Разные единицы измерения остаются отдельными строками	✅
A5	Ручное добавление позиции в список покупок	✅
A6	Пустое состояние + итог «осталось купить N из M»	✅
A7	Несуществующий id рецепта → страница 404	✅
Состояние хранится в памяти до перезагрузки — в соответствии с mvp.md.

Скриншоты

Главная

https://screenshots/home.png

Каталог рецептов

https://screenshots/recipes.png

Карточка рецепта с ингредиентами

https://screenshots/recipe-detail.png

Календарь блюд с назначенным меню на неделю

https://screenshots/calendar-page.png

Пустой календарь до назначения блюд

https://screenshots/calendar-empty.png

Список покупок, сформированный из меню

https://screenshots/shopping-page.png

Отметки о покупке и итоговое количество

https://screenshots/shopping-checked.png

https://screenshots/shopping-sum.png

Страница 404

https://screenshots/not-found.png

Тесты и покрытие

Целевой модуль ЛР6 — агрегация списка покупок frontend/src/domain/shopping.ts
(чистая функция aggregate + remainingCount). Покрытие:

Файл	Stmts	Branch	Funcs	Lines
domain/shopping.ts	100 %	100 %	100 %	100 %
pages/CalendarPage.tsx	100 %	100 %	100 %	100 %
pages/ShoppingPage.tsx	100 %	100 %	100 %	100 %
Порог coverageThreshold для src/domain/shopping.ts — 90 % по всем столбцам,
задан в frontend/jest.config.ts.

Проверить локально:

sh
cd frontend
npm run test:coverage