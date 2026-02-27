# Microfrontend Page Builder

Два независимых React-приложения связанных через Module Federation.

## Стек
- Vite + @originjs/vite-plugin-federation
- React 19 + TypeScript
- Apollo Client + GraphQL
- MSW (Mock Service Worker)
- Mitt (Event Bus)

## Запуск

### Remote (запускать первым)
- cd remote
- npm install
- npm run build
- npm run preview
# → http://localhost:3001

### Host
- cd host
- npm install
- npm run dev
# → http://localhost:3000

Открыть: http://localhost:3000
