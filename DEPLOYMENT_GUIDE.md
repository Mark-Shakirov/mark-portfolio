# 🚀 Руководство по запуску и публикации портфолио на GitHub

В этом файле описаны простые шаги по проверке, настройке под себя и публикации вашего портфолио в интернет с помощью **GitHub Pages** (абсолютно бесплатно).

---

## 🛠️ Шаг 1. Локальная проверка и настройка данных

1. Откройте файл `src/data/portfolioData.js`.
2. Измените ваши контакты (Email, Telegram, имя, аватар и ссылки на репозитории).
3. Установите зависимости и запустите локальный сервер разработки:
   ```bash
   npm install
   npm run dev
   ```
4. Откройте адрес `http://localhost:5173` в браузере и убедитесь, что все выглядит отлично!

---

## 🌐 Шаг 2. Деплой сайта-портфолио на GitHub Pages

### Вариант A: Автоматический деплой через пакетик `gh-pages` (Самый простой)

1. Установите пакет `gh-pages`:
   ```bash
   npm install gh-pages --save-dev
   ```
2. В файле `package.json` добавьте поле `homepage` и скрипты `predeploy` и `deploy`:
   ```json
   {
     "homepage": "https://<ваш-username>.github.io/<название-репозитория>",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```
3. Запустите команду публикации:
   ```bash
   npm run deploy
   ```
   *Сайт скомпилируется и автоматически задеплоится на GitHub Pages!*

### Вариант Б: Через GitHub Actions (Рекомендуемый современный способ)

1. Создайте новый публичный репозиторий на GitHub (например, `portfolio`).
2. Запушьте ваш код в репозиторий:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/<ваш-username>/<название-репозитория>.git
   git push -u origin main
   ```
3. На сайте GitHub перейдите в **Settings** -> **Pages**.
4. В пункте **Build and deployment** выберите **Source: GitHub Actions** (или Deploy from a branch -> `gh-pages`).

---

## 🎨 Шаг 3. Оформление главной страницы GitHub (Profile README)

1. Создайте **новый репозиторий на GitHub**, имя которого **совпадает с вашим логином GitHub**.
   *Например: если ваш логин `alexey-dev`, то имя репозитория должно быть `alexey-dev`.*
2. Поставьте галочку **"Add a README file"** при создании.
3. Скопируйте содержимое файла `GITHUB_PROFILE_README.md` из этого проекта и вставьте в созданный `README.md` в репозитории.
4. Замените логин `username` на ваш реальный логин GitHub и сохраните!

---

## 🌟 Чек-лист для откликов на вакансии Junior:

- [x] Работающий Live Demo портфолио (ссылка вида `https://username.github.io/portfolio`)
- [x] Заполненный профиль GitHub с зелеными квадратиками коммитов
- [x] Понятные `README.md` с описанием и скриншотами внутри каждого пет-проекта
- [x] Указаны контакты (Telegram, Email) в шапке профиля
