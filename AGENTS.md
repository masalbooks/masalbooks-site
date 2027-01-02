# AGENTS.md

## This repo is PUBLIC — read before writing anything

`masalbooks-site` is the public source for masalbooks.com. Do NOT commit:
- personal names (owners, family, staff)
- home or personal addresses
- phone numbers
- personal emails (only @masalbooks.com is allowed)
- SSN, EIN, or any tax/ID numbers
- passwords, API keys, tokens, or any secret
- **business plan, strategy, money or legal content** — that lives ONLY in the
  private `masalbooks-business` repo

## What this repo is

Static website for masalbooks.com (GitHub Pages). Plain HTML/CSS/JS, no build step.
Theme tokens: `assets/css/theme.css`. Brand files: `assets/brand/` (not served).
Local preview: `python3 -m http.server 8000` from the repo root.

## Safety net

- A local pre-commit hook blocks sensitive data and business-plan markers. Keep it intact.
- `.gitignore` keeps `.env`, keys and secrets out. Keep it intact.
- Before pushing: show the staged diff to the owners and get an OK.
