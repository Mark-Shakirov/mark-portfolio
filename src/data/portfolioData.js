export const personalInfo = {
  name: "Марк Шакиров",
  role: "Junior Frontend / Fullstack Developer",
  status: "🟢 В активном поиске работы / стажировки",
  location: "Санкт-Петербург, Россия (Готов к удаленке)",
  bio: "Разрабатываю современные, быстрые и отзывчивые веб-приложения на React, JavaScript и Node.js. Сосредоточен на написании чистого кода, понимании асинхронности, компонентах с высоким UX и быстром освоении нового стека.",
  githubUrl: "https://github.com/Mark-Shakirov",
  telegramUrl: "https://t.me/shmark0",
  email: "markshakirov2008@mail.ru",
  linkedinUrl: "https://github.com/Mark-Shakirov",
  resumeUrl: "#"
};

export const stats = [
  { label: "Пет-проектов в портфолио", value: "4+" },
  { label: "Часов практики и кода", value: "600+" },
  { label: "Решенных задач на LeetCode / Codewars", value: "150+" },
  { label: "Готовность к старту", value: "100%" }
];

export const skillsCategories = [
  {
    id: "frontend",
    title: "Frontend Development",
    skills: [
      { name: "JavaScript (ES6+)", level: "Advanced Junior", icon: "JS" },
      { name: "TypeScript", level: "Intermediate", icon: "TS" },
      { name: "React.js / Hooks", level: "Advanced Junior", icon: "REACT" },
      { name: "HTML5 / Semantic UI", level: "Solid", icon: "HTML" },
      { name: "CSS3 / SCSS / Tailwind", level: "Advanced Junior", icon: "CSS" },
      { name: "Redux Toolkit / Zustand", level: "Intermediate", icon: "STATE" },
      { name: "REST API / Axios / Fetch", level: "Solid", icon: "API" }
    ]
  },
  {
    id: "backend",
    title: "Backend & Database",
    skills: [
      { name: "Node.js / Express", level: "Intermediate", icon: "NODE" },
      { name: "PostgreSQL / Prisma", level: "Basic-Interm", icon: "DB" },
      { name: "MongoDB / Mongoose", level: "Basic", icon: "MONGO" },
      { name: "JWT Auth / Cookies", level: "Intermediate", icon: "AUTH" }
    ]
  },
  {
    id: "tools",
    title: "Инструменты & DevOps",
    skills: [
      { name: "Git / GitHub / Git Flow", level: "Solid", icon: "GIT" },
      { name: "Vite / Webpack", level: "Intermediate", icon: "BUILD" },
      { name: "Docker (Basic)", level: "Basic", icon: "DOCKER" },
      { name: "Postman / Swagger", level: "Solid", icon: "POST" },
      { name: "Figma (Верстка по макету)", level: "Solid", icon: "FIGMA" },
      { name: "VS Code / Chrome DevTools", level: "Pro", icon: "DEV" }
    ]
  },
  {
    id: "fundamentals",
    title: "Фундамент & CS",
    skills: [
      { name: "ООП & Функциональный стиль", level: "Solid", icon: "CODE" },
      { name: "Асинхронный JS (Event Loop, Promises)", level: "Solid", icon: "LOOP" },
      { name: "Базовые структуры данных и алгоритмы", level: "Basic", icon: "ALGO" },
      { name: "Адаптивная & Кроссбраузерная верстка", level: "Solid", icon: "RESP" }
    ]
  }
];

export const projects = [
  {
    id: 1,
    title: "TaskFlow — Адаптивный Канбан-трекер задач",
    category: "React / Fullstack",
    shortDescription: "Приложение управления проектами в стиле Trello с drag-and-drop, фильтрацией, локальным сохранением и тёмной темой.",
    fullDescription: "Полноценный SPA-трекер задач. Реализована система Drag-and-Drop для столбцов и карточек, фильтрация по приоритетам и тегам, сохранение в localStorage, валидация форм и поддержка кастомных категорий. Написан с упором на чистую архитектуру React-компонентов.",
    tags: ["React", "JavaScript", "Tailwind CSS", "Context API"],
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&auto=format&fit=crop&q=80",
    githubUrl: "https://github.com/Mark-Shakirov",
    demoUrl: "https://Mark-Shakirov.github.io",
    highlights: [
      "Оптимизированный рендеринг списков",
      "Полная адаптивность под мобильные устройства",
      "Чистая файловая структура и кастомные хуки"
    ]
  },
  {
    id: 2,
    title: "WeatherPulse — Интерактивный прогноз погоды",
    category: "Frontend / API",
    shortDescription: "Приложение погоды с автоматическим определением геопозиции, почасовым прогнозом, графиками и стильной анимацией.",
    fullDescription: "Приложение взаимодействует с OpenWeatherMap API. Включает поиск по городам с автодополнением, сохранение избранных локаций, отрисовку динамических графиков температуры и ультрафиолетового индекса.",
    tags: ["JavaScript ES6+", "React", "Chart.js", "REST API", "CSS Modules"],
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&auto=format&fit=crop&q=80",
    githubUrl: "https://github.com/Mark-Shakirov",
    demoUrl: "https://Mark-Shakirov.github.io",
    highlights: [
      "Обработка ошибок сети и состояния загрузки (Skeleton UI)",
      "Кэширование последних запросов",
      "Динамическая смена фона в зависимости от погоды"
    ]
  },
  {
    id: 3,
    title: "DevStore — E-commerce каталога цифровых товаров",
    category: "Fullstack / Node.js",
    shortDescription: "Интернет-магазин с корзиной, авторизацией, пагинацией, фильтрами и серверной частью на Node.js / Express.",
    fullDescription: "Fullstack пет-проект. На фронтенде реализован удобный каталог с умным фильтром и интерактивной корзиной. На бэкенде — REST API на Express с JWT-авторизацией, шифрованием паролей bcrypt и база данных PostgreSQL (Prisma ORM).",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Prisma", "JWT"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80",
    githubUrl: "https://github.com/Mark-Shakirov",
    demoUrl: "https://Mark-Shakirov.github.io",
    highlights: [
      "Реализация полных CRUD-операций для товаров и заказов",
      "Безопасная авторизация пользователей",
      "Пагинация и поиск по каталогу с debounce"
    ]
  }
];

export const roadmapSteps = [
  {
    period: "Этап 1 (Выполнено)",
    title: "Фундамент и База",
    description: "Глубокое изучение JS ES6+, асинхронности, DOM API, верстки HTML/CSS, а также освоение Git/GitHub."
  },
  {
    period: "Этап 2 (Выполнено)",
    title: "React Экосистема & SPA",
    description: "Освоение React (Hooks, Context, Router), работы с REST API, состояниями и создание собственных пет-проектов."
  },
  {
    period: "Этап 3 (Текущий)",
    title: "Fullstack Навыки & TypeScript",
    description: "Перевод проектов на TypeScript, углубление в Node.js / Express, работу с PostgreSQL/MongoDB и авторизацию."
  },
  {
    period: "Этап 4 (Планы на 2026)",
    title: "Next.js, SSR & CI/CD",
    description: "Изучение Server-Side Rendering (Next.js 14+), написание авто-тестов (Jest/Vitest) и настройка GitHub Actions."
  }
];
