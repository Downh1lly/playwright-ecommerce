Playwright E-commerce UI Tests

Pet-проект: набор UI-автотестов для e-commerce приложения на Playwright + TypeScript. Разработан самостоятельно для демонстрации подхода к организации автотестов (Page Object Model) и отработки архитектурных паттернов.

Стек
Playwright — фреймворк для UI-автоматизации
TypeScript
GitHub Actions — запуск тестов в CI
Структура проекта

├── fixtures/            # кастомные фикстуры Playwright
├── pages/               # Page Object Model — классы страниц приложения
├── test-data/           # тестовые данные для тест-кейсов
├── tests/               # сами тест-кейсы
├── playwright.config.ts # конфигурация Playwright
└── storageState.json    # сохранённое состояние авторизации для переиспользования между тестами

Что реализовано:
*Организация тестов по паттерну Page Object Model
*Переиспользуемые фикстуры для настройки тестового окружения
*Вынесение тестовых данных в отдельный слой (test-data)
*Переиспользование состояния авторизации через storageState, чтобы не логиниться в каждом тесте
*Автозапуск тестов через GitHub Actions

Запуск тестов:
npm install
npx playwright test

Открыть HTML-отчёт после прогона:
npx playwright show-report

Проект выполнен как демонстрация практических навыков UI-автоматизации на Playwright + TypeScript.
