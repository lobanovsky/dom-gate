# dom-gate

PWA для управления шлагбаумами на базе устройств ELDES. Развёрнуто по адресу [gate.mr17dom1.ru](https://gate.mr17dom1.ru).

## Что умеет

- Авторизация / регистрация / сброс пароля
- Просмотр списка зон и устройств (шлагбаумов)
- Открытие шлагбаума немедленно или с задержкой 45 секунд
- Звонок на устройство через `tel:` (если у устройства задан номер телефона)
- Установка как PWA на телефон (offline-capable через Service Worker)

## Стек

| Слой | Технология |
|---|---|
| UI | React 19 + TypeScript, MUI v9, styled-components |
| Сборка | Vite |
| Состояние | Redux Toolkit + redux-persist |
| HTTP | Axios (base URL — `VITE_BACKEND_URL`) |
| Уведомления | notistack |
| PWA | Workbox + Vite |
| Тесты | Vitest + React Testing Library |

## Почему Vite

Проект был переведён с `react-scripts` / Create React App на Vite, потому что CRA устарел и плохо сочетается с современными версиями React, TypeScript и тестовых библиотек. Vite быстрее запускает dev-сервер, быстрее собирает приложение и лучше подходит для React 19 + TypeScript 6. Деплойный контракт сохранён: production-сборка по-прежнему создаётся в `./build/`.

## Быстрый старт

```bash
# установить зависимости
npm install --legacy-peer-deps

# запустить dev-сервер
VITE_BACKEND_URL=https://api.example.com npm start
```

Приложение будет доступно на [http://localhost:3000](http://localhost:3000).

## Переменные окружения

| Переменная | Обязательная | Описание |
|---|---|---|
| `VITE_BACKEND_URL` | да | Базовый URL бэкенда, рекомендуемый вариант для Vite |
| `REACT_APP_BACKEND_URL` | нет | Legacy fallback для совместимости со старой CRA-конфигурацией |

## Команды

```bash
npm start                        # Dev-сервер Vite на :3000
npm run dev                      # То же, что npm start
npm run build                    # Type-check и production-сборка в ./build/
npm run build:dev                # Type-check и сборка в development mode
npm test                         # Vitest в watch-режиме
npm test -- --run                # Тесты однократно
```

## Публикация

GitHub Actions проверяет тесты и сборку. При обновлении master или ручном запуске на master сборка отправляется через SSH в ~/dom-gate на Ubuntu. API остаётся на https://gate-backend.housekpr.ru.

На сервере нужны Python 3.12+, deploy.py, каталог www, docker-compose.yml и conf/conf.d/default.conf. Для запуска используется docker compose up -d. Traefik обслуживает HTTPS. Конфигурация сервера обновляется вручную.

Секрет DEPLOY_KEY соответствует отдельному ключу с restrict и принудительной командой flock /home/mr17dom1/dom-gate/deploy.lock python3 /home/mr17dom1/dom-gate/deploy.py. Скрипт переключает ссылку current и сохраняет previous. Для отката повторно запустите успешную сборку нужного коммита.

## Структура src/

```
src/
├── backend/        # axios-клиент и типы API
├── components/     # переиспользуемые компоненты (layout, loading, кнопки)
├── hooks/          # кастомные хуки
├── services/       # сервисный слой
├── store/          # Redux-срез auth (auth/reducer.ts)
├── utils/          # константы (IS_DEBUG и др.)
└── views/          # страницы: auth/, eldes/, profile/
```

## Основные API-эндпоинты

| Метод | Путь | Описание |
|---|---|---|
| POST | `/api/v1/auth/login` | Вход |
| POST | `/api/v1/auth/registration` | Регистрация |
| POST | `/api/v1/auth/reset-password` | Сброс пароля |
| GET | `/api/private/devices` | Список зон и устройств |
| POST | `/api/private/devices/:id/open` | Открыть шлагбаум |
| POST | `/api/private/devices/:id/open-delayed?delay=45` | Открыть с задержкой |
| PATCH | `/api/private/users/:id/platform` | Обновить платформу пользователя |

401 / 403 ответы автоматически разлогинивают пользователя.
