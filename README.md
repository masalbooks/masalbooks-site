# Masal Books website

Static website for Masal Books — new and used children's books for little ones.

Planned live URL: <https://masalbooks.com/>

## Pages

| Path | File | Purpose |
|---|---|---|
| `/` | `index.html` | Coming-soon home page |
| `/pages/newsletter/` | `pages/newsletter/index.html` | Newsletter signup page (placeholder form) |
| `/pages/privacy/` | `pages/privacy/index.html` | Plain-English privacy policy |
| `/404.html` | `404.html` | Not-found page |

Also includes `robots.txt`, `sitemap.xml`, and `assets/`.

## Theme

- **Direction:** Warm Storybook
- **Colors & fonts:** all tokens live in `assets/css/theme.css` (single file to swap the theme).
- **Palette:** terracotta `#9a4e36`, warm cream `#fffaf0` / `#f9eee1`, olive `#a1922f`, golden yellow `#f1b531`, dark brown `#2f2620`, soft pink `#f2a9a2`.
- **Fonts:** Fraunces (headings) and Nunito Sans (body), self-hosted in `assets/fonts/` under the SIL Open Font License (license files included).

## Brand files

Original uploads are kept full-size in `assets/brand/` (not served to site visitors):

| File | Size | Notes |
|---|---|---|
| `badge-terracotta.png` | 1080×1080, 447 KB | Mascot only, cream circle on terracotta |
| `badge-olive.png` | 1024×1024, 363 KB | Mascot only, cream circle on olive |
| `logo-horizontal-cream.png` | 2720×1536, 832 KB | Horizontal lockup on cream |
| `logo-horizontal-dark.png` | 2720×1536, 605 KB | Horizontal lockup on dark brown |
| `logo-horizontal-white.png` | 2400×600, 245 KB | Horizontal lockup on white |
| `logo-stacked-cream.png` | 2720×1536, 580 KB | Stacked lockup on cream |
| `logo-stacked-dark.png` | 2720×1536, 455 KB | Stacked lockup on dark brown |
| `logo-stacked-white.png` | 2720×1536, 581 KB | Stacked lockup on white |

Web-optimized crops used by the site are in `assets/images/` (plus `assets/favicon.ico` and `assets/apple-touch-icon.png`).

## Local preview

From the repo root:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000/>. You can also open `index.html` directly in a browser.

Relative links are used throughout so the site works both at the domain root (`masalbooks.com`) and at the GitHub Pages project path (`masalbooks.github.io/masalbooks-site/`). Internal links point to `index.html` files so they also work when opening the files directly without a server.

## Not live yet

- Email signup is a disabled placeholder until the email tool and form wording are decided.
- GitHub Pages and GoDaddy DNS still need to be configured (see `todo.md`).
