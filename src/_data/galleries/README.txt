Галерии – как се обновяват снимките
===================================

Свещи:  сложи файлове в images/candles/
Плетива: сложи файлове в images/crochet/

След това в терминал:

  npm run sync-galleries
  npm run build

(sync-galleries презаписва JSON от папките; build обновява _site за WAMP/Netlify)

WAMP: рефреш с Ctrl+F5 ако още виждаш стари снимки в браузъра.
