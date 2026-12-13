<div align="center">

# dom-gate

**Шлагбаумы жилого комплекса на одном экране**

[![Сборка и публикация](https://github.com/lobanovsky/dom-gate/actions/workflows/deploy.yml/badge.svg?branch=master)](https://github.com/lobanovsky/dom-gate/actions/workflows/deploy.yml)
![React 19](https://img.shields.io/badge/React-19-087EA4?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)

[Открыть приложение](https://gate.mr17dom1.ru) · [Локальный запуск](#локальный-запуск) · [Публикация](#публикация)

</div>

Житель выбирает зону и нажимает **«Заехать»** или **«Выехать»**. Приложение отправляет команду через API. Если у устройства есть номер телефона, рядом с кнопкой появляется значок трубки для звонка.

<p align="center">
  <img src="docs/light.png" width="30%" alt="Экран входа по электронной почте и паролю">
  <img src="docs/day.png" width="30%" alt="Въезд и выезд с территории и паркинга в светлой теме">
  <img src="docs/night.png" width="30%" alt="Управление шлагбаумами в тёмной теме">
</p>

<p align="center"><em>Вход и управление в двух темах. Зоны и устройства на скриншотах вымышлены.</em></p>

## Как пользоваться

1. Откройте [gate.mr17dom1.ru](https://gate.mr17dom1.ru) на телефоне. Войдите или зарегистрируйтесь.
2. Выберите устройство из списка доступных вам зон. Чтобы обновить приложение, нажмите значок со стрелкой в левом верхнем углу.
3. Для быстрого запуска добавьте приложение на домашний экран через меню браузера. Для отправки команд через API нужен интернет.

## Локальный запуск

Понадобятся Node.js 24, npm и совместимый API. Репозиторий содержит только фронтенд. Список устройств и права доступа определяет сервер.

```bash
git clone https://github.com/lobanovsky/dom-gate.git
cd dom-gate
npm ci --legacy-peer-deps
VITE_BACKEND_URL=https://api.example.com npm run dev
```

Замените `https://api.example.com` на адрес тестового API. Разрешите на нём запросы с [http://localhost:3000](http://localhost:3000) и откройте этот адрес в браузере.

Vite подставляет `VITE_BACKEND_URL` при сборке. Значение видно в браузере, поэтому не помещайте в него ключи или пароли.

Необязательная переменная `VITE_DONATION_PHONE` задаёт номер для кнопки «Поблагодарить разработчика». В рабочей сборке GitHub Actions берёт его из `DONATION_PHONE`. Номер виден посетителям сайта. Если он не задан, кнопка скрыта.

| Команда | Результат |
| --- | --- |
| `npm test` | Vitest следит за изменениями файлов |
| `npm test -- --run` | Однократный запуск тестов |
| `VITE_BACKEND_URL=https://api.example.com npm run build` | Проверка типов и сборка в каталоге `build/` |

## Как устроен клиент

| Каталог | Назначение |
| --- | --- |
| [views/auth](src/views/auth) | Вход, регистрация и восстановление пароля |
| [views/eldes](src/views/eldes) | Зоны, устройства и команды для шлагбаумов ELDES |
| [components](src/components) | Общие элементы интерфейса на Material UI и styled-components |
| [store](src/store) | Состояние сессии и список устройств в Redux Toolkit |
| [backend](src/backend) | Настройка Axios и обработка ошибок авторизации |

## Публикация

[GitHub Actions](.github/workflows/deploy.yml) запускает тесты и сборку для pull request. При обновлении `master` или ручном запуске из этой ветки добавляется этап публикации.

1. GitHub Actions передаёт сборку на сервер по SSH. Для этого используется отдельный ключ `DEPLOY_KEY`.
2. [Скрипт на сервере](deploy.py) проверяет архив и переключает ссылку `current` на новый каталог. Предыдущая сборка остаётся в `previous`.
3. [nginx](conf/conf.d/default.conf) раздаёт файлы в [Docker](docker-compose.yml), а Traefik обслуживает HTTPS. GitHub Actions сверяет опубликованные `version.txt` и `index.html` с файлами сборки.

Конфигурация сервера обновляется отдельно. Для собственного развёртывания настройте домен, сеть Docker, адрес API, SSH-подключение и ключ хоста под свою инфраструктуру.
