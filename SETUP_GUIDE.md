# Руководство по настройке сайта

## 1. Замена контента-заглушек

### Фотографии
Замени файл `assets/avatar_placeholder.jpg` на своё реальное фото.
Рекомендуемые размеры: минимум 600×800 px, соотношение сторон 3:4.

### Тексты
Открой `index.html` и найди все места с пометкой `[добавь...]` или `[заглушка]` — замени на свои реальные данные.

### Ссылки на соцсети
В `index.html` найди и замени:
- `https://t.me/YOURTELEGRAM` → твой Telegram
- `https://instagram.com/YOURINSTAGRAM` → твой Instagram
- `https://wa.me/YOURPHONE` → твой WhatsApp (формат: `https://wa.me/79001234567`)

---

## 2. Настройка формы заявок (Formspree — бесплатно)

1. Зайди на [formspree.io](https://formspree.io) и создай бесплатный аккаунт
2. Создай новую форму — получишь ID вида `xyzabcde`
3. В файле `script.js` найди строку:
   ```js
   const FORMSPREE_ID = 'YOUR_FORMSPREE_ID';
   ```
   Замени `YOUR_FORMSPREE_ID` на свой ID, например: `xyzabcde`
4. Теперь все заявки будут приходить на твой email

**Альтернатива:** Форма может отправлять заявки прямо в Telegram через бота.
Напиши мне, если хочешь настроить этот вариант.

---

## 3. Интеграция платёжной системы

### Вариант А: ЮКасса (Yookassa) — рекомендуется для России

1. Зарегистрируйся на [yookassa.ru](https://yookassa.ru)
2. Получи `shop_id` и `secret_key`
3. Добавь кнопки оплаты в карточки услуг:

```html
<!-- Пример кнопки оплаты через ЮКасса -->
<button class="btn btn-primary" onclick="openYookassaPayment('consultation')">
  Оплатить консультацию
</button>
```

Добавь в `script.js`:
```js
function openYookassaPayment(productType) {
  // Для статического сайта используй ЮКасса виджет
  // Документация: https://yookassa.ru/developers/payment-forms/widget
  const widget = new window.YooMoneyCheckoutWidget({
    confirmation_token: 'YOUR_CONFIRMATION_TOKEN', // Получается с бэкенда
    return_url: 'https://yoursite.com/thanks',
    error_callback: function(error) { console.error(error); }
  });
  widget.render('payment-form');
}
```

**Важно:** ЮКасса требует бэкенд для создания платежей. Для статического GitHub Pages
рекомендуется использовать ЮКасса через сторонний сервис или Telegram-бота.

### Вариант Б: Тинькофф Оплата

Аналогично ЮКасса — требует бэкенд.
Документация: [developer.tinkoff.ru](https://developer.tinkoff.ru)

### Вариант В: Простое решение для GitHub Pages (без бэкенда)

Для статического сайта без сервера лучший вариант — **прямые ссылки на оплату**:

1. **ЮМани (ЮKassa для физлиц):** Создай кнопку оплаты на [yoomoney.ru/transfer/myservices](https://yoomoney.ru/transfer/myservices)
2. **Тинькофф:** Создай платёжную ссылку в личном кабинете
3. **Telegram-бот:** Настрой бота с оплатой через Telegram Payments

Пример добавления ссылки оплаты в карточку услуги:
```html
<!-- В index.html, в карточке "Разовая консультация" -->
<a href="https://yoomoney.ru/to/YOURWALLET/AMOUNT" class="btn btn-primary" target="_blank">
  Оплатить — 5 000 ₽
</a>
```

---

## 4. Публикация на GitHub Pages

### Шаг 1: Создай репозиторий
```bash
git init
git add .
git commit -m "Initial landing page"
```

### Шаг 2: Создай репозиторий на GitHub
```bash
gh repo create olga-kulakova-landing --public
git remote add origin https://github.com/YOURUSERNAME/olga-kulakova-landing.git
git push -u origin main
```

### Шаг 3: Включи GitHub Pages
1. Зайди в Settings → Pages
2. Source: Deploy from a branch
3. Branch: main / (root)
4. Сохрани — сайт появится по адресу `https://YOURUSERNAME.github.io/olga-kulakova-landing`

### Шаг 4: Подключи свой домен (если есть)
1. В Settings → Pages → Custom domain введи свой домен
2. У регистратора домена добавь CNAME запись: `www → YOURUSERNAME.github.io`

---

## 5. Аналитика (Google Analytics / Яндекс.Метрика)

Добавь перед `</head>` в `index.html`:

```html
<!-- Яндекс.Метрика -->
<script type="text/javascript">
   (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
   m[i].l=1*new Date();
   for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
   k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
   (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
   ym(YOUR_COUNTER_ID, "init", { clickmap:true, trackLinks:true, accurateTrackBounce:true });
</script>
```

---

## 6. Структура файлов

```
olga-kulakova-landing/
├── index.html          ← Главная страница
├── style.css           ← Все стили
├── script.js           ← JavaScript
├── SETUP_GUIDE.md      ← Это руководство
└── assets/
    ├── hero_bg.jpg           ← Фон главного экрана
    ├── section_bg_1.jpg      ← Фон светлых секций
    ├── section_dark_bg.jpg   ← Фон тёмных секций
    └── avatar_placeholder.jpg ← ЗАМЕНИ на своё фото!
```
