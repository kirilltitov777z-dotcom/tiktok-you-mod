# TikTok You — сайт мода

Статичный сайт в стиле motion для распространения мода TikTok You.
Вёрстка: чистый HTML/CSS/JS, без сборки. Деплой — GitHub Pages через Actions.

## Что внутри

- `index.html` — герой с маской слова, анимированный телефон, возможности, шаги установки и блок скачивания.
- `styles.css` — палитра с одним акцентом (coral), easing `cubic-bezier(.16, 1, .3, 1)`, grain, drifting grid, stagger ~90 мс.
- `script.js` — появление блоков при прокрутке, счётчики, подтверждение начала скачивания.
- `.github/workflows/deploy.yml` — публикация на GitHub Pages при пуше в `main`.

## Скачивание

Кнопки ведут на последний релиз:

```
https://github.com/kirilltitov777z-dotcom/tiktok-you-mod/releases/latest/download/TikTok_You-5.2-47.9.3.apk
```

Чтобы обновить файл:

1. Загрузите новый APK в новый релиз с тегом `v...` и именем ассета `TikTok_You-5.2-47.9.3.apk`.
2. Если имя файла меняется, поправьте ссылки в `index.html`.

Файл не лежит в репозитории: 390 МБ слишком много для git. Раздача идёт через релиз.

## Локальный просмотр

```bash
python3 -m http.server 8080
```

Откройте `http://localhost:8080`.
