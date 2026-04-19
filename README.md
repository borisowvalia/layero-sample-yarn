# Layero sample — Yarn + React + Vite

Демо-репозиторий для Layero с **Yarn Classic** (1.x): в корне только `yarn.lock`, без `package-lock.json`.

## Команды

```bash
yarn install
yarn build
```

Артефакты сборки — каталог `dist/`.

На Layero при обнаружении `yarn.lock` используется `yarn install --frozen-lockfile` и `yarn build` (если не переопределено в настройках проекта).
