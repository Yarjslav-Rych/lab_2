# Лабораторна робота №5

## Розгортання вебсайту

**Варіант:** 22  
**Студент:** Yaroslav Rychak  
**Спеціальність:** Кібербезпека  
**Навчальний заклад:** НУЛП  

## Мета роботи

Навчитися публікувати статичний вебсайт і React-застосунок у мережі, підключати Git-репозиторій до хостинг-платформи та перевіряти автоматичне оновлення після комітів.

## 1. Створення репозиторію GitHub

Публічний репозиторій:

`https://github.com/Yarjslav-Rych/lab_2`

До репозиторію завантажено вихідний код статичного та React-проєктів.

[Репозиторій GitHub](https://github.com/Yarjslav-Rych/lab_2)

## 2. Розгортання статичного сайту

Статичний проєкт знаходиться в папці `lab_5/html`.

Параметри Vercel:

| Параметр | Значення |
|---|---|
| Framework Preset | Other |
| Root Directory | `lab_5/html` |
| Build Command | не потрібна |
| Output Directory | не потрібна |

Опублікована адреса: [https://yarjslav-rych-lab5-html.vercel.app](https://yarjslav-rych-lab5-html.vercel.app). Відповідь сервера перевірена: HTTP 200.

Локальний preview статичного сайту:

![Статичний сайт — локальний preview](./static-deployment-preview.png)

## 3. Розгортання React-застосунку

React-проєкт знаходиться в папці `lab_5/react` і збирається через Vite.

Параметри Vercel:

| Параметр | Значення |
|---|---|
| Framework Preset | Vite |
| Root Directory | `lab_5/react` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

Опублікована адреса: [https://yarjslav-rych-lab5-react.vercel.app](https://yarjslav-rych-lab5-react.vercel.app). Відповідь сервера перевірена: HTTP 200.

Локальний preview React-застосунку:

![React-застосунок — локальний preview](./react-deployment-preview.png)

## 4. Оновлення та перевірка

Репозиторій GitHub `Yarjslav-Rych/lab_2` підключений до обох проєктів Vercel. Для HTML-проєкту встановлено Root Directory `lab_5/html`, для React-проєкту — `lab_5/react`; production-гілка обох проєктів — `main`. Підключення та налаштування перевірено у Vercel.

Після `git push` у `main` Vercel автоматично створює production-розгортання для обох сайтів. Для інших гілок і pull request створюються preview-розгортання. Для React-проєкту запускається `npm run build`, результат публікується з `dist`; статичний сайт віддається без кроку збірки.

Якщо потрібно розгорнути вручну, статичний сайт можна оновити командою `npx vercel deploy --prod --project yarjslav-rych-lab5-html` із папки `lab_5/html`, а React-сайт — `npx vercel deploy --prod --project yarjslav-rych-lab5-react` із папки `lab_5/react`.

[Папка Lab 5 у GitHub](https://github.com/Yarjslav-Rych/lab_2/tree/main/lab_5)

## 5. Питання для самоконтролю

1. **Що завантажує браузер?** Браузер завантажує HTML-документ, потім пов’язані CSS, JavaScript, шрифти й зображення з домену статичного розгортання. Файли беруться з файлової системи розгортання хостинг-платформи або CDN.
2. **Навіщо підключати Git?** Автоматична збірка й розгортання після `git push`, preview для гілок і pull request, історія розгортань та відкатів.
3. **Що відбувається після `git push`?** GitHub надсилає webhook у Vercel; платформа отримує commit, встановлює залежності, запускає збірку, публікує Output Directory у CDN і оновлює production-домен.
4. **Для чого Root Directory?** Вказує папку, де знаходиться проєкт. Змінюється для монорепозиторію або коли проєкт лежить у вкладеній папці.
5. **Чому HTML не збирається, а Vite збирається?** Звичайний HTML готовий до віддачі як набори файлів. Vite перетворює JSX і модулі, об’єднує ресурси й формує готову папку `dist`.
6. **Що таке Output Directory?** Це папка готового сайту після збірки. Для Vite це `dist`.
7. **Production і preview.** Production використовується головною гілкою і виробничим доменом. Preview створюється для інших гілок і pull request.
8. **Навіщо не тримати `node_modules` у Git?** Папка велика й залежить від ОС. Залежності відновлюються за `package-lock.json` командою встановлення.
9. **Як працює HTTPS?** Vercel видає та продовжує TLS-сертифікати через свого провайдера і налаштовує HTTPS/перенаправлення замість користувача.
10. **Де шукати помилки розгортання?** У логах конкретного Deployment у Vercel: install/build/runtime logs показують помилки залежностей, збірки й змінних середовища.

## Висновок

Статичний проєкт не потребує збірки та розгортається як набір HTML/CSS/JS-файлів. React/Vite-проєкт потребує встановлення залежностей і команди `npm run build`, після чого публікується папка `dist`. Підключення GitHub забезпечує автоматичне оновлення production-сайту після наступних комітів.
