# Static website — detailed todo

Step 1 online: one static site on **`masalbooks.com`** with a coming-soon home page, newsletter page, privacy page, and a placeholder for email signup.

**Status 26 Dec 2026:** static site files built locally (four pages, warm storybook theme, optimized logo assets, self-hosted fonts, SEO files). Logo uploaded to `assets/brand/` with web crops in `assets/images/`. GitHub Pages not enabled yet; DNS untouched.

**Order decided 26 Dec 2026:** build the website first. Email setup (`hello@masalbooks.com`), Klaviyo, and the real signup form come after the site, once we decide the signup offer, form fields, and welcome email.

---

## Rules — read first

- [x] Static site only: HTML, CSS, small JS if needed. No server, no database.
- [x] **No checkout, no payments, no cart, no Shopify** now. Shopify comes later, after LLC + seller's permit + city license + DBA.
- [x] **No home address** anywhere on the site. No phone number unless approved.
- [x] Do not collect emails in site code. Use a placeholder now; Klaviyo form later.
- [x] No custom email system. One list, one tool later.
- [x] Keep the final URL paths **exactly**: `/`, `/pages/newsletter`, `/pages/privacy`. This makes the later move to Shopify easier.
- [x] Use **relative links** (for example `../privacy/` or `/pages/newsletter/`) that work both on `masalbooks.github.io/masalbooks-site/` and on `masalbooks.com`. Test both.
- [x] Public repo: never commit private info, passwords, API keys, or home address.
- [x] No business docs in this repo. Keep the website files only.
- [x] Cost: **$0**. GoDaddy stays the domain registrar. GitHub Pages hosts the site.
- [x] Do not promise a launch date on the site until it is confirmed. Use "Coming soon". Keep the site general — no city or location line.
- [x] Footer legal name now: **Masal Books**. Do not write LLC/DBA legal wording until the LLC and DBA are approved; decide when to update.

---

## 1. Theme — from the logo

- [x] Upload the logo to `assets/` (originals in `assets/brand/`; web crops in `assets/images/`).
- [x] Record the logo file name and size here or in `README.md`.
- [x] Look at the logo: list its **2–3 main colors** and any accent color.
- [x] Check what background the logo needs: light, dark, or transparent. Do not put it on a background where it disappears.
- [x] Pick a direction that matches the logo: **Warm Storybook** (cream, terracotta, olive, golden yellow).
  - **Warm Storybook:** cream, deep brown, terracotta, rounded serif headings.
  - **Bright Playful:** white, sunny yellow/orange, sky blue, bold rounded sans.
  - **Clean Local:** white, dark green, coral accent, simple sans.
  - If the logo points to another look, follow the logo.
- [x] Define the palette:
  - [x] primary color (`#9a4e36` terracotta)
  - [x] accent color (`#f1b531` golden yellow; olive `#a1922f`)
  - [x] background color (`#fffaf0` / `#f9eee1`)
  - [x] body text color (`#3b2d25`, 12.7:1 on cream)
  - [x] muted text/border color (`#6d5a4c` muted, 6.3:1; `#e6d7c2` border)
  - [x] Check body text contrast is at least 4.5:1 on the background.
- [x] Pick **two fonts max** (one heading, one body). Free fonts or system fonts. Must be easy to read on a phone. (Fraunces + Nunito Sans, self-hosted)
- [x] Put colors and fonts in **one** CSS variables file (e.g. `assets/css/theme.css`) so the theme is easy to swap.
- [x] Make a favicon from the logo (`favicon.ico` or `assets/favicon.png` / `.svg`).
- [x] Test the logo in the header, at small size, and on mobile.
- [x] If no logo file is ready yet: use a text wordmark **Masal Books** and mark the theme step as waiting. (Not needed — logo supplied.)

**Theme decision (26 Dec 2026):** Warm Storybook. Palette: terracotta `#9a4e36`, cream `#fffaf0`/`#f9eee1`, olive `#a1922f`, golden yellow `#f1b531`, dark brown `#2f2620`, pink `#f2a9a2`. Fonts: Fraunces (headings) + Nunito Sans (body). Logo: originals in `assets/brand/`; favicon `assets/favicon.ico`. All tokens in `assets/css/theme.css`.

---

## 2. Pages and structure

Build these four pages at these exact paths.

### `/` — `index.html` (home, coming soon)

- [x] Header: logo / text wordmark **Masal Books**, nav links to Newsletter and Privacy.
- [x] Hero: **Masal Books** + one short line on what we sell (children's books, new and used).
- [x] "What we sell" section: new books + used paper books, ages 0–15. Board books only if like-new. Keep it short and plain.
- [x] "Coming soon" message. Do not promise a specific launch date yet.
- [x] No location line — keep the site general, not tied to one city.
- [x] Email signup placeholder: short promise (e.g. "First look at new arrivals and updates") + a clearly disabled/coming-soon note, or a non-working field marked `disabled`. Do not make it look functional.
- [x] Maybe mention the free **Story + Activity Pack** as a future signup offer, only if we decide to use that wording. (Omitted — signup offer wording still undecided.)
- [x] Footer: Masal Books, links to Newsletter and Privacy, copyright year, contact area (use `hello@masalbooks.com` once it exists; otherwise "Email coming soon").
- [x] One H1 on the page.

### `/pages/newsletter/` — `index.html` (signup page)

- [x] Title: Newsletter / signup page.
- [x] Short promise: first look at new arrivals and news/updates.
- [x] Placeholder signup area. Replace with the real Klaviyo embed later.
- [x] Short consent/privacy line + link to `/pages/privacy/` (same wording later as the Klaviyo form).
- [x] State that signup is for adults/parents only. Never collect emails from children.
- [x] Mention the free **Story + Activity Pack** if we keep that signup hook; say it is coming soon and do not link a real PDF yet. (Omitted — hook not decided.)
- [x] One H1 on the page.

### `/pages/privacy/` — `index.html`

- [x] Plain-English privacy page.
- [x] What data we collect: email address, optional first name, optional child's age band.
- [x] Why: to send news about new books, new arrivals, and offers. Unsubscribe in every email.
- [x] Email tool: Klaviyo (add once confirmed). Do not say a tool we are not using. (Placeholder "Who sends our emails" until tool is confirmed.)
- [x] We do not sell personal data.
- [x] Contact: `hello@masalbooks.com` once set up; until then "contact email coming soon".
- [x] Effective date field.
- [x] No home address. Update legal entity name after LLC/DBA is decided.
- [x] One H1 on the page.

### `404.html`

- [x] Simple "Page not found" with a link back to home.
- [x] Same header/footer style.

### Shared basics

- [x] `lang="en"`.
- [x] Semantic HTML: `header`, `nav`, `main`, `footer`, `h1` once per page.
- [x] Consistent header/footer on every page.
- [x] Skip carts, shop pages, subscription pages, blog pages, login, search.
- [x] No forms other than the placeholder signup area.

---

## 3. Copy and assets

- [x] Logo files in `assets/`.
- [x] Favicon linked from every page.
- [x] Only original or clearly licensed images. No random web images. If no images are needed, use clean type + color; that is fine.
- [x] Add `alt` text to every image, including the logo if it is an image.
- [x] Short plain copy. Short sentences, no jargon, no "leverage" language.
- [x] No lorem ipsum, no "TODO" text visible on the site.
- [x] No home address, personal phone, or private info anywhere.
- [x] Check spelling of **Masal Books** everywhere.
- [x] No mention of prices or sales until permits and store are allowed.

---

## 4. SEO basics

- [x] Unique `<title>` per page with **Masal Books** + **children's books** where it fits naturally.
- [x] Unique meta description per page (about 150–160 characters).
- [x] One H1 per page.
- [x] `<link rel="canonical">` on every page pointing to `https://masalbooks.com/...` with the final URL path.
- [x] Open Graph + Twitter card meta tags (title, description, image) optional but good.
- [x] `robots.txt` allowing all crawlers and pointing to the sitemap.
- [x] `sitemap.xml` with the final URLs: `/`, `/pages/newsletter/`, `/pages/privacy/`.
- [x] Do not add fake business address, phone, reviews, or ratings. No structured data unless it is true.
- [ ] After the domain is live: verify Google Search Console, submit `sitemap.xml`, confirm pages are indexed.

---

## 5. GitHub Pages + GoDaddy DNS

- [ ] Commit and push the site files to `main`.
- [ ] Add `CNAME` file at repo root with one line: `masalbooks.com`.
- [ ] Preview first on the GitHub Pages URL before touching DNS.
- [ ] Turn on GitHub Pages: Settings → Pages → deploy from `main`, root folder. **check** the exact menu labels.
- [ ] Enforce HTTPS once the custom domain is verified.
- [ ] In GoDaddy DNS:
  - [ ] Add/verify apex `A` records for `masalbooks.com` to GitHub Pages IPs. **check** current GitHub docs before changing.
  - [ ] Add `www` `CNAME` to `masalbooks.github.io`. **check**.
  - [ ] Do NOT delete or change existing MX/TXT records unless needed. Email setup comes later.
  - [ ] Check for domain verification record if GitHub asks.
- [ ] Wait for DNS to update. Test `https://masalbooks.com/`, `/pages/newsletter/`, `/pages/privacy/`.
- [ ] Decide redirect between `www.masalbooks.com` and `masalbooks.com`; keep one canonical domain.
- [ ] Turn on 2FA on GitHub and GoDaddy if not already.

---

## 6. Email signup form — later

Blocked until we decide: the signup offer, the form fields, and who writes the welcome email. Do these after the site is live.

- [ ] Decide Klaviyo vs Mailchimp in the business plan. (Klaviyo free recommended: 250 profiles, 500 emails/month. **fact, check current limits.**)
- [x] Set up `hello@masalbooks.com` (Zoho Mail Free or Lite).
- [ ] Add MX, SPF, DKIM, DMARC records in GoDaddy. Test send and receive.
- [ ] Create the email account/list. Turn on double opt-in.
- [ ] Build one embedded signup form with consent text: email, first name (optional), child's age band (optional), tags `subscription-waitlist` and `bundle-interest`.
- [ ] Write the short welcome email. Send yourself a test.
- [ ] Replace the placeholder on `/` and `/pages/newsletter/` with the real form code.
- [ ] Check consent text matches the privacy page. Do not pre-check consent. Adults only.
- [ ] Test signup, welcome email, and unsubscribe on phone and desktop.
- [ ] Do not store emails in this repo. No custom backend.

---

## 7. Booth QR code

- [ ] After `/pages/newsletter/` is live: make a QR code that opens `https://masalbooks.com/pages/newsletter/`.
- [ ] Test it with a phone camera.
- [ ] Save the QR image for the booth sign (add to the site repo or booth folder once used).

---

## 8. QA before launch

- [ ] Preview locally and on the GitHub Pages URL.
- [x] Test on phone and desktop widths.
- [x] Click every nav and footer link. No broken links.
- [x] Check the 404 page works.
- [x] Check every page has a title, meta description, one H1, and canonical.
- [ ] Check `robots.txt` and `sitemap.xml` load at the live domain.
- [x] Check no checkout, no prices, no forms that appear to work when they do not.
- [x] Check no home address or private info on any page or in the repo.
- [x] Check images load and have alt text; test logo on mobile.
- [x] Check text contrast and keyboard focus.
- [x] Check the site works with JS turned off (static pages should).
- [x] Check page speed is simple: no heavy libraries, no giant images.
- [ ] Confirm HTTPS works and the canonical domain redirects correctly.

---

## 9. Launch

- [ ] All boxes above checked.
- [ ] Site live at `https://masalbooks.com/`.
- [ ] Google Search Console verified; sitemap submitted.
- [ ] Update the business plan status: website step done; next step is email + form decisions.
- [ ] Record launch date.

---

## Do not do yet

- Do not build a shop, cart, checkout, payments, shipping pages, or product listings.
- Do not start Shopify.
- Do not publish blog posts or the Story/Activity Pack PDF.
- Do not run ads.
- Do not add analytics or tracking pixels without deciding privacy wording first.
- Do not add a second email tool or custom email backend.

---

## Open decisions / blockers

- [x] Logo file uploaded — originals in `assets/brand/`, web crops in `assets/images/`.
- [x] Theme direction chosen — Warm Storybook, tokens in `assets/css/theme.css`.
- [ ] Signup offer wording not decided.
- [ ] Klaviyo vs Mailchimp not decided.
- [ ] Form fields and welcome email writer not decided.
- [x] `hello@masalbooks.com` set up (Zoho MX records live) and linked on the site.
- [ ] LLC/DBA legal wording not final — keep footer as **Masal Books** for now.
- [ ] Launch date not confirmed — do not put a date on the site.
- [ ] DNS access to GoDaddy confirmed before changing records.

---

## Done when

The static site is live at `https://masalbooks.com/` with `/`, `/pages/newsletter/`, `/pages/privacy/`, working `robots.txt` + `sitemap.xml`, theme matching the logo, placeholder signup, no checkout, and no home address.
