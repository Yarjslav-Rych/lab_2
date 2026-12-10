const themeToggle = document.getElementById('theme-toggle');
const modal = document.getElementById('contact-modal');
const contactClose = document.getElementById('contact-close');
const contactForm = document.getElementById('contact-form');
const reviewsContainer = document.getElementById('reviews');
const systemInfoContainer = document.getElementById('system-info');

const browserInfo = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    online: navigator.onLine,
    screen: `${screen.width}x${screen.height}`,
    availableScreen: `${screen.availWidth}x${screen.availHeight}`,
    colorDepth: screen.colorDepth,
    currentUrl: location.href,
};

Object.entries(browserInfo).forEach(([key, value]) => {
    localStorage.setItem(`lab4_${key}`, String(value));
});

systemInfoContainer.innerHTML = '';
for (let index = 0; index < localStorage.length; index += 1) {
    const key = localStorage.key(index);
    if (!key) continue;
    const value = localStorage.getItem(key);
    if (!key.startsWith('lab4_')) continue;

    const row = document.createElement('div');
    row.textContent = `${key.replace('lab4_', '')}: ${value}`;
    systemInfoContainer.appendChild(row);
}

async function loadReviews() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/22/comments');
        if (!response.ok) {
            throw new Error(`Помилка сервера: ${response.status}`);
        }

        const comments = await response.json();
        reviewsContainer.innerHTML = '';

        comments.forEach((comment) => {
            const article = document.createElement('article');
            article.className = 'review';

            const name = document.createElement('strong');
            name.textContent = comment.name;

            const email = document.createElement('span');
            email.textContent = comment.email;

            const text = document.createElement('p');
            text.textContent = comment.body;

            article.append(name, email, text);
            reviewsContainer.appendChild(article);
        });
    } catch (error) {
        reviewsContainer.innerHTML = `<p>Не вдалося завантажити відгуки: ${error.message}</p>`;
    }
}

function applyTheme(theme) {
    document.body.classList.toggle('dark-mode', theme === 'dark');
    themeToggle.textContent = theme === 'dark' ? 'Світла тема' : 'Темна тема';
    localStorage.setItem('lab4_theme', theme);
}

function getTimeTheme() {
    const hour = new Date().getHours();
    return hour >= 7 && hour < 21 ? 'light' : 'dark';
}

applyTheme(getTimeTheme());

themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
    applyTheme(nextTheme);
});

loadReviews();

function openModal() {
    if (sessionStorage.getItem('lab4_contact_closed') === 'true') return;
    modal.hidden = false;
    document.getElementById('name').focus();
}

setTimeout(openModal, 60000);

contactClose.addEventListener('click', () => {
    modal.hidden = true;
    sessionStorage.setItem('lab4_contact_closed', 'true');
});

contactForm.addEventListener('submit', (event) => {
    if (contactForm.action.endsWith('/YOUR_FORM_ID')) {
        event.preventDefault();
        const formData = new FormData(contactForm);
        const subject = encodeURIComponent('Зворотний зв’язок із лабораторної роботи');
        const body = encodeURIComponent(
            `Ім’я: ${formData.get('name')}\n` +
            `Email: ${formData.get('email')}\n` +
            `Телефон: ${formData.get('phone')}\n\n` +
            `Повідомлення:\n${formData.get('message')}`
        );
        window.location.href = `mailto:Jirychak@gmail.com?subject=${subject}&body=${body}`;
    }
});
