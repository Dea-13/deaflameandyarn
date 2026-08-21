Галерии – как се обновяват снимките
===================================

Два начина (без база данни). Netlify deploy остава при commit/push.

Build автоматично:
  1) optimize-images  → WebP в images/{folder}/opt/
  2) sync-galleries   → JSON
  3) eleventy         → _site/

------------------------------------------------
A) Decap CMS (upload в браузъра)
------------------------------------------------
1. https://deaflameandyarn.netlify.app/admin/
2. Свещи / Плетива → Media → Upload (оригинали в images/candles или crochet)
3. Publish → Netlify build оптимизира и обновява галерията

------------------------------------------------
B) През чат с Cursor агента
------------------------------------------------
Прати снимките + „качи в candles/crochet“ → агентът слага файловете.
Commit само ако поискаш. След build се създават opt/*.webp.

------------------------------------------------
C) Ръчно
------------------------------------------------
1. Сложи оригинали в images/candles/ или images/crochet/
2. npm run build
   (optimize + sync + eleventy)

Локален преглед: npm start → http://localhost:8080/

Оптимизация само:
  npm run optimize-images

Галерията ползва леки WebP (~900px). Lightbox ползва *.full.webp (~1600px).
Файлове с „logo“ в името не влизат в галерията.
