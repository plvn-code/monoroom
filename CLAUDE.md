# MONOROOM — жіночий одяг (Instagram @monoroom.ua)

- Client: women's clothing store MONOROOM, IG @monoroom.ua (1.3K, ~900 posts). Bio: «Стильні образи, які виглядають
  дорого · Відправка в межах України та закордон · Безпечна оплата | Обмін/повернення · t.me/monoroomua». Orders in
  Telegram **@MONOROOM23** (captions) + Direct. No phone, address, showroom or history published — never invent them.
- Brief 2026-12-21: premium, expensive, beautiful, **white**, examples **onebyone.ua + domino.ua**, **mobile first**.
- Ukrainian only, port **3108**, Chrome. Built by copying ~/Desktop/tilky (domino + onebyone) + the middleware fix from
  ~/Desktop/maska → **do not run `_ig/sync.sh`**.
- Catalogue: `scripts/catalog.py` — 92 models / 7 cats (puffers 12, outer 17, dresses 10, suits 16, knit 14, basics 9,
  shoes 14) from posts Sep–Dec 2026. Prices «uah», model numbers (`code` → «Модель № …» in details, searchable), sizes,
  colours, materials from captions. Other houses' names used as fabric names in captions («плащівка монклер», «твід
  Шанель») are NOT repeated. New = posted ≥ 2026-11-20. Reel frames with burnt-in prices/stickers are cut with `CROP`.
- Home (`src/app/[lang]/page.tsx` + `HOME` in content.ts): hero (пуфери / сукні / костюми) → 2 big + 4 small tiles →
  новинки → trio (Crush, Bubble, KARA) → reels «Фото і відео — реал» (public/video) → shoes rail → holiday banner →
  delivery banner (Telegram channel + chat) → Instagram row.
- Checkout: Нова Пошта or «За кордон»; order text goes to Telegram @MONOROOM23 (`site.chat = "telegram"`).
- Wordmark «MONOROOM» (text, Playfair); favicon/OG from `scripts/brand.py`.
- Screenshots: `node ~/Desktop/_ig/cdpshot.mjs <url> <out.png> <width> [mobile=1]` (pass `0` for desktop).
- Live: https://monoroom.vercel.app (Vercel vladgogal) + GitHub plvn-code/monoroom; redeploy `~/Desktop/_ig/ship.sh monoroom monoroom monoroom`.
- Raw IG media deleted after the build; `research/ig.json` keeps captions. CDN links expire → re-scrape with
  `~/Desktop/_ig/scrape.js` (Playwright, profile page) → `~/Desktop/_ig/monoroom.json`.

# Client store built on the shared shop template

**Talk to the user in Russian.** The client section at the top of this file says who the client is, the languages and
the port. Read `docs/STATUS.md` first.

## How the site is put together
- Template source: `~/Desktop/_shoptpl` (white onebyone.ua style, from LAIMA/Brooklyn). Shared code is copied into a site
  with `~/Desktop/_ig/sync.sh <folder>` — it never touches the site's own files:
  `src/lib/site.ts` (facts, languages, currency, chat), `src/content.ts` (all brand copy), `scripts/catalog.py`,
  `src/data/`, `public/`, `src/app/site.css`, icons/OG image, `CLAUDE.md`, `docs/`. Fix shared bugs in the template, then sync.
- Languages: `site.langs` — first is the default (no URL prefix), the second (kz) lives under `/kz/…`.
  Texts are `{ ru, kz }`; `ru` is the **primary slot** (it holds Ukrainian on a Ukrainian site). Interface strings
  are Russian in code and go through `src/lib/ua.ts` on Ukrainian sites (`tr(lang, ru, kz, ua?)`).
- Orders: `/checkout` → `api/orders` → Telegram if `TELEGRAM_BOT_TOKEN`+`TELEGRAM_CHAT_ID`, otherwise the order text is
  sent to the brand's chat (`site.chat`: WhatsApp prefilled; Direct/Telegram/Viber — text copied, chat opened).
- Wordmark = text (`site.logoText`), or a traced PNG via `site.logo` (CSS mask).

## Commands
```bash
./scripts/restart.sh                          # build + restart preview on the port in .port
npm run lint && npx tsc --noEmit              # must stay clean
PY=~/Desktop/nudes/research/.venv/bin/python
$PY -I scripts/prep.py <name>                 # ~/Desktop/_ig/<name>.json → research/ (posts since 2026-09-01)
$PY -I scripts/fetch.py covers|<code>…        # photos → research/raw/<code>_<i>.jpg (CDN links expire in days → re-scrape)
$PY -I scripts/frames.py <code>…              # 10 frames per reel → research/raw/<code>_f0…f9.jpg
$PY -I scripts/covers.py <sheet> · rows.py <sheet> <code>…   # contact sheets → research/sheets
$PY -I scripts/build.py                       # catalog.py + raw → src/data/catalog.json + public/images/{p,ed}
$PY -I scripts/reels.py <code>[:start]…       # muted loops → public/video
$PY -I scripts/brand.py "WORD" "SUBLINE" ed1 ed2 ed3   # icon, apple-icon, OG image
```
`node_modules` → symlink to `~/Desktop/nudes/node_modules`. Raw frames are deleted after a build (low disk).

## Rules
- Only facts from the brand's Instagram (bio, captions, highlights). No invented prices, sizes, addresses, history.
- Cards are 2:3 (`RATIO` in catalog.py); avoid frames with two people or items on hangers when a worn shot exists.
- Never put state-driven classes on a `[data-reveal]` element. Check 390 px and 1440 px (and the second language).
