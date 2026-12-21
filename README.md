# Кабинет покупателя

Фронтенд-прототип кабинета клиента торговой компании. Покупатель видит статус заявки, подобранные товары и может скачать учебный счёт.

Сейчас в репозитории каркас Next.js. Интерфейс заявки появится на следующих этапах.

## Стек

- Next.js App Router
- React
- TypeScript
- CSS Modules
- SCSS
- Светлая и тёмная тема

## Локальный запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

Сборка:

```bash
npm run build
npm start
```

Проверки качества:

```bash
npm run lint
npm run lint:css
npm run format
npm run format:check
npm run typecheck
npm run test
npm run check
```

Перед коммитом Husky запускает `npm run check`: ESLint, Stylelint, Prettier, TypeScript и unit-тесты.

## Учебные материалы

- `src/data/order.json` — заявка, реквизиты и позиции
- `public/invoice-demo.pdf` — учебный счёт для скачивания
