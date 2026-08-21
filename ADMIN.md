# Админ панел (Decap CMS) – настройка в Netlify

След deploy на този код админът е на:

**https://deaflameandyarn.netlify.app/admin/**

Преди първо влизане направи еднократно в [Netlify Dashboard](https://app.netlify.com/):

## 1. Identity

1. Site configuration → **Identity** → **Enable Identity**
2. Registration preferences → **Invite only** (препоръчително)
3. Invite users → покани своя email

## 2. Git Gateway

1. Identity → Services → **Git Gateway** → **Enable Git Gateway**
2. Оставя ролите празни (всеки логнат потребител може да публикува), освен ако искаш роля `admin`

## 3. Първо отваряне на /admin

1. Отвори `/admin/`
2. Ако Decap покаже бутон за Identity / Git Gateway – потвърди
3. Accept invite от email → задай парола → влез

## Upload

1. Колекция **Свещи** или **Плетива**
2. **Media** → Upload
3. Снимките отиват в `images/candles/` или `images/crochet/`
4. Commit от Decap → Netlify `npm run build` (sync + Eleventy) → сайтът се обновява

## Качване през чат (алтернатива)

Прати снимките в Cursor и кажи в коя папка. Агентът ги слага и sync-ва; commit само по твое поискване.

## Локално

`npm start` → сайт на http://localhost:8080/  
Админът с Git Gateway работи най-добре на production URL (`/admin/`), не през localhost.
