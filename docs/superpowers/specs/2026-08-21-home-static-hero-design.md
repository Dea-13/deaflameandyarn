# Homepage static hero (replace carousel)

Дата: 2026-08-21  
Статус: одобрен — имплементация  
Избор: **B** статичен hero без слайдер

## Цел

Премахване на Bootstrap carousel от началото. Един спокоен първи екран: бранд, едно изречение, 2 CTA, едно силно изображение.

## Обхват

- `src/index.njk` — замяна на carousel markup с `.home-hero`
- `src/_data/home.json` — `hero` обект (title, lead, ctas, image); `carousel` може да остане за справка или да се махне
- `css/style.css` — стилове за `.home-hero` (layout, типография, CTA); старите banner/carousel правила не чупим за legacy

Не включва: промяна на nav, home-story секциите, галериите.

## Copy

- title: DeaFlame & Yarn
- lead: Ръчно изработени свещи и плетива — уют, аромат и топлина в едно ателие.
- CTA1: Свещи → candles.html
- CTA2: Плетива → knitted-toys.html
- image: images/candles/61-tropical-cocktail-candles-banner.webp (силен продуктов кадър)

## Layout

Desktop: 2 колони — copy | image. Мобилен: image под/над copy, центрирани CTA.
Фон: съществуващ `header_section` / banner-bg. Без dots, без autoplay.
