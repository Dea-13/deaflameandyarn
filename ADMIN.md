# Админ панел (Decap CMS) – настройка в Netlify

Админ URL: **https://deaflameandyarn.netlify.app/admin/**

## Важно

**Git Gateway (стъпка 2) се вижда едва след като включиш Identity (стъпка 1).**  
Ако още не си натиснала **Enable Identity**, менюто Services / Git Gateway няма да се появи.

В новия Netlify UI имената са:
- **Project configuration** (или Site configuration) – настройки на сайта
- не общият Team overview

## 1. Enable Identity (задължително първо)

1. Влез в [app.netlify.com](https://app.netlify.com/)
2. Отвори сайта **deaflameandyarn** (кликни върху проекта)
3. Вляво: **Project configuration** (или **Site configuration** / иконка зъбно колело)
4. В лявото подменю потърси **Identity**
5. Натисни **Enable Identity**

Ако не виждаш Identity:
- Увери се, че си вътре в **конкретния сайт**, не в Team settings
- Потърси в search на dashboard: `Identity`
- Direct link (замени SITE_ID ако трябва): Site → Configuration → Identity

След Enable Identity:

1. **Registration** → **Invite only**
2. **Invite users** → въведи своя email → Accept от имейла

## 2. Enable Git Gateway (след Identity)

Път според [документацията на Netlify](https://docs.netlify.com/manage/security/secure-access-to-sites/git-gateway/):

**Project configuration → Identity → Services → Git Gateway → Enable Git Gateway**

Стъпки:

1. Пак **Project configuration → Identity**
2. Скрол надолу до секция **Services**
3. Намери **Git Gateway**
4. **Enable Git Gateway**

Ако няма секция Services:
- Презареди страницата след Enable Identity
- Identity трябва да е **Enabled** (не само отворена страницата)
- Опитай: Identity → таб/линк **Services** в подменюто

Забележка: Git Gateway е **deprecated** за нови проекти, но още работи за Decap. Ако Netlify изобщо не показва Identity/Git Gateway за акаунта ти, кажи – ще минем на качване през чат + git (без /admin).

## 3. Вход в /admin

1. https://deaflameandyarn.netlify.app/admin/
2. Login с email от invite
3. Колекция **Свещи** или **Плетива** → **Media** → Upload

## Качване през чат (без Netlify Identity)

Прати снимките в Cursor + „качи в candles/crochet“.  
Агентът ги слага в папката и sync-ва; commit само ако поискаш.

## Локално

`npm start` → http://localhost:8080/  
Админът с Git Gateway работи най-добре на production `/admin/`.
