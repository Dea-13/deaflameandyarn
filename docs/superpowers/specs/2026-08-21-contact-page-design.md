# Contact page redesign

Дата: 2026-08-21  
Статус: одобрен — имплементация

## Цел
Замяна на тъмния `contact_section` с розово-кремав layout в стила на home/gallery.

## Обхват
- `src/contact.njk` — нов markup (`.contact-page`)
- `css/style.css` — стилове; старите `.contact_*` остават за legacy ако се ползват другаде

## Layout
Intro (заглавие + текст) → мрежа от линк-карти (локация, email, соц.) → заоблена снимка.
