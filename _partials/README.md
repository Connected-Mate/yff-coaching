# Shared page parts (no build step)

The site is plain static HTML. Every page **copies** the three parts below. Copy only what sits between the
`<!-- BEGIN x -->` and `<!-- END x -->` lines (the two lines above BEGIN keep the fragment files out of Google).
Do not edit `css/style.css`, `js/main.js` or anything in `assets/`: ask Agent A / the chief of staff.

`page-template.html` is a complete, working page built from these parts, with every shared block on it.
Start from it: open http://127.0.0.1:<port>/_partials/page-template.html to see the blocks.

All paths are **root-absolute** (`/css/…`, `/assets/…`), so the same copy works at any folder depth.
Consequence: preview from the repo root (`python3 -m http.server <port> --bind 127.0.0.1`), never by opening a file.

## Page skeleton

```html
<!DOCTYPE html>
<html lang="fr">            <!-- "en" on English pages -->
<head>
    …head.html…
    <script type="application/ld+json">…page schema…</script>
</head>
<body>
    …header.html (or header.en.html)…
    <main id="main">        <!-- id="main" is the skip-link target: required -->
        <section class="page-hero">…breadcrumb + H1…</section>
        …
    </main>
    …footer.html (or footer.en.html)…
</body>
</html>
```

## Placeholders to replace on every page

| Placeholder | Where | Replace with |
|---|---|---|
| `{{TITLE}}` | head (title + og:title) | Page title from the plan, under 60 characters |
| `{{DESCRIPTION}}` | head (description + og:description) | 140–155 characters, `"` written `&quot;` |
| `{{PATH}}` | head (canonical + og:url) | The page's own path with trailing slash: `/running-club-toulouse/`, `/` for the home, `/blog/hyrox-what-is-it.html` |
| `{{PATH_FR}}`, `{{PATH_EN}}` | head (hreflang) | Paths of the FR page and its EN twin. **No twin → delete the 3 hreflang lines and the HREFLANG comment.** x-default always points to the FR path. Both pages of a pair carry the same 3 lines. |
| `{{OG_TYPE}}` | head | `website`, or `article` for blog posts and the 2027 guide |
| `{{OG_LOCALE}}` | head | `fr_FR` or `en_GB` |
| `{{LANG_SWITCH_URL}}` | header | The twin page in the other language. No twin → the other language's home (`/en/` from a French page, `/` from an English page) |
| `{{WA_TEXT}}` | header ×1, footer ×4 | URL-encoded WhatsApp opening line naming the page. FR: `Bonjour Yohan, je te contacte depuis la page « <page> » du site YFF Coaching.` (non-breaking spaces inside « »); EN: `Hello Yohan, I’m messaging you from the “<page>” page of the YFF Coaching website.` Encode with `encodeURIComponent` / `urllib.parse.quote(text, safe='')`. Use the same value in your page's own WhatsApp buttons. |

Also per page:

- **Active menu entry:** on the entry of your page change `class="nav-link"` to `class="nav-link active" aria-current="page"`. Pages that are not in the menu change nothing.
- **Own share image (optional):** replace the `og:image` URL, keep it 1200×630 and update `og:image:alt`. Default is `/assets/images/og-yff-coaching.jpg`.
- **`noindex` pages** (`/go/*`, redirect stubs): do not use `head.html` at all (no Umami there). `404.html` shows the indexable-free variant.
- **`og:image:alt` on English pages:** translate it.
- Leave the Umami line and `TODO-UMAMI-WEBSITE-ID` as they are: one search-and-replace will set the ID everywhere.
- `js/analytics.js` is referenced by the head and is delivered by Agent G.

## French typography (all FR text, alt, meta, JSON-LD)

- A non-breaking space (U+00A0, typed as the character, not `&nbsp;`) before `:` `;` `?` `!` and inside `« »`.
- Typographic apostrophe `’`, never `'`, in text and JSON-LD.
- `1 000 m` with a narrow non-breaking space (U+202F); `315 €`, `100 %`, `8 km` with U+00A0.
- FAQ text and the FAQPage JSON-LD must stay identical, spaces included: change both together.

## Breadcrumb (every page except the two home pages)

Visible, first thing inside the hero, plus a matching `BreadcrumbList` in the page's JSON-LD:

```html
<nav class="breadcrumb" aria-label="Fil d’Ariane">   <!-- EN: aria-label="Breadcrumb" -->
    <ol>
        <li><a href="/">Accueil</a></li>              <!-- EN: <a href="/en/">Home</a> -->
        <li><span aria-current="page">Running Club</span></li>
    </ol>
</nav>
```

## Contact buttons

Every call to action is a real link. A link with class `open-contact` opens the contact chooser (WhatsApp /
Instagram / e-mail / call, part of the footer) when JavaScript runs, and goes straight to WhatsApp when it does not:

```html
<a href="https://ig.me/m/yofirefit" class="btn btn-primary" data-book rel="noopener">Réserver une séance</a>
```

Never `href="#"`.

**Contact mode (07/12/2026).** No phone number anywhere, not even inside links. WhatsApp goes through Yohan's username link `https://wa.me/yofirefit` (with `?text=` per page); it is the main contact. Instagram direct messages (`https://ig.me/m/yofirefit`) and e-mail are the other choices. WhatsApp links carry `data-wa="<encoded prefilled text>"`; `WHATSAPP_USERNAME` at the top of `js/main.js` rebuilds them. Never write a `wa.me/<number>` link.
(no chooser). Every closing call to action has a primary `Écrire sur WhatsApp` / `Message me on WhatsApp` button and,
right under its buttons, the contact line:

```html
<p class="contact-line"><a data-wa="…" target="_blank" rel="noopener noreferrer" hidden>[WhatsApp icon] WhatsApp</a><a href="https://www.instagram.com/yofirefit/">[Instagram icon] @yofirefit</a><a href="mailto:yff.coaching@gmail.com">[mail icon] yff.coaching@gmail.com</a></p>
```

## Footer rules

- The `<address class="footer-nap">` block is the name / address block (no phone). It must stay **byte-identical**
  on every page of the same language. The street is a home address and is never published (Q1 answered): "31400 Toulouse" only.
- No F45 mention anywhere (07/12/2026): /coach-f45-balma-gramont/ is a redirect stub to the home page.
- Menu (06/12/2026): Coaching HYROX, Guide HYROX, HYROX Toulouse 2027, Résultats, Qui est Yohan + the WhatsApp button (EN: HYROX Coaching, HYROX in Toulouse, Personal Training, What is HYROX?, About Yohan). Everything else is in the footer.
- The French footer has three link groups (Coaching, Guide HYROX, À découvrir) and the class `footer-4 footer-5`; the English footer keeps two groups and `footer-4`.
- `/blog/` and `/blog/hyrox-c-est-quoi/` are redirect stubs to `/guide-hyrox/` (article folded into the guide). `/guide-hyrox/` and `/blog/hyrox-what-is-it.html` are a hreflang pair.
- Google profile (14/12/2026): the last link group ends with two links to the Google Business Profile, `Avis Google ★ 5,0` / `Google reviews ★ 5.0` (https://g.page/r/CXt-1-FeUc_aEBM) and `Laisser un avis` / `Leave a review` (same link + `/review`). Update the note there when the Google rating changes.
- The footer also carries the lightbox and the contact chooser: one copy per page, never two.

## Blocks available in `css/style.css` (all shown in `page-template.html`)

| Block | Classes |
|---|---|
| Inner page hero | `section.page-hero` (+ `has-image` with a `div.page-hero-image`), `h1.page-title`, `p.page-lead`, `div.page-actions` |
| Section | `section.page-section` (+ `alt` for the lighter background), `div.container` (+ `narrow` for text), existing `header.section-header`, `span.section-tag`, `h2.section-title`, `em.text-accent` |
| "En bref" | `div.en-bref > h2 + ul > li` |
| Real numbers | `div.proof-bar > div.proof-item > span.proof-number + span.proof-label` |
| Practical facts | `dl.facts > div.fact > dt + dd` (`<small>` inside `dd` for a detail) |
| Pending information | `p.notice` |
| Cards | `div.card-grid > a.card` or `div.card` (`h3`, `p`, `span.card-price`, `span.card-more`) |
| Long text | `div.prose` (h2, h3, p, ul, ol, links), `p.updated` with a `<time>`, `a.text-link` outside prose |
| Tables | `div.table-wrap > table.data-table` with `caption`, `thead`, `th scope` |
| FAQ | `div.faq > details.faq-item > summary > h3` + `div.faq-answer`. Works without JavaScript; the text must match the FAQPage schema word for word |
| Internal links | `nav.related-links > a` |
| Closing call to action | `section.cta-band` (WhatsApp button + `p.contact-line`) |
| Instagram grid | `div.insta-grid > a > img` (square, self-hosted images) |
| HYROX stamp | `p.hyrox-stamp` = official logo (`<picture>` webp + png, `alt="HYROX"`, 108×15) + `<span>Coach certifié</span>` (EN `Certified coach`). In the page hero, right before `div.page-actions`; copy it from `/coaching-hyrox-personnalise/` |
| Buttons | existing `a.btn.btn-primary`, `a.btn.btn-outline`, `btn-large`, `btn-small` |
| Home sections | all existing classes of `index.html` still work (`#hero`, `.services-grid`, `.split-section`, `.pricing-tier`, …) |
| Photo band | `figure.photo-band` between two sections, `style="--focus:50% 40%"` sets the crop; add a `<source media="(max-width: 600px)">` with the 480 px file. Rendered only when near (content-visibility) |
| Phone contact bar | `div.mobile-cta#mobileCta` right after `</footer>` (in `footer.html`): one WhatsApp link. `js/main.js` shows it once the first section is scrolled past and hides it over the footer, the menu and the contact chooser |

Design rules (05/12/2026 pass): red is for actions and the home headline only (`em.text-accent` renders plain elsewhere);
no gradient fills, no coloured side stripes, no lifting cards; section headers are left-aligned; one stat row per page.

Motion: `animate-on-scroll`, `animate-slide-left`, `animate-slide-right`, `animate-scale` reveal a block on scroll.
They are only hidden when JavaScript runs and the visitor accepts motion, so content is never lost.
Do not put them on the H1 or on anything in the first screen.

## Images

Everything is in `/assets/images/`. Photos exist as AVIF and WebP in several widths plus one light JPEG
fallback. Always write `width` and `height` (the fallback's size below) and `loading="lazy"`, except the first
image of the page (`loading="eager" fetchpriority="high"`).

```html
<picture>
    <source type="image/avif" srcset="/assets/images/coaching-gym-480.avif 480w, /assets/images/coaching-gym-800.avif 800w, /assets/images/coaching-gym-1200.avif 1200w" sizes="(max-width: 768px) 90vw, 600px">
    <source type="image/webp" srcset="/assets/images/coaching-gym-480.webp 480w, /assets/images/coaching-gym-800.webp 800w, /assets/images/coaching-gym-1200.webp 1200w" sizes="(max-width: 768px) 90vw, 600px">
    <img src="/assets/images/coaching-gym.jpg" alt="…" width="1200" height="983" loading="lazy" decoding="async">
</picture>
```

| Photo (`/assets/images/<name>-<width>.avif|webp`, fallback `<name>.jpg`) | Widths | Fallback size |
|---|---|---|
| `yohan-coach-toulouse` | 480, 800, 941 | 941×1097 (07/12/2026, Yohan in front of the Dôme de la Grave, Toulouse) |
| `coaching-gym` | 480, 800, 1200 | 1200×983 |
| `coaching-trx` | 480, 800, 1200 | 1200×1901 |
| `consultation` | 480, 800, 1066 | 1066×976 |
| `consultation-2` | 480, 800, 1066 | 1066×730 |
| `group-indoor` | 480, 800, 1200 | 1200×779 |
| `group-outdoor` | 480, 800, 1200 | 1200×779 |
| `hyrox-bootcamp` | 480, 800, 1200 | 1200×812 |
| `spartan-race` | 480, 800, 1167 | 1167×1410 |
| `banner-dual` | 480, 800, 1200 | 1200×408 |
| `app-phone` | 480, 800, 1200 | 1200×572 |
| `blog/hyrox-coach` | 480, 800, 1200 | 1200×1600 |
| `blog/hyrox-finish` | 480, 799 | 799×1200 |
| `blog/hyrox-podium` | 480, 800, 1200 | 1200×1600 |
| `blog/hyrox-victory` | 480, 800 | 800×1200 |

What the photos show (do not caption beyond this): `yohan-coach-toulouse` Yohan arms crossed, YFF t-shirt, Dôme de la Grave and Pont-Neuf behind; `coaching-gym`,
`coaching-trx` one-to-one coaching in a gym; `consultation`, `consultation-2` Yohan with a client at a laptop;
`group-indoor`, `group-outdoor` group photos (taken abroad, not in Toulouse); `spartan-race` Yohan at an obstacle
race finish; `banner-dual` wide dark banner; `app-phone` phone showing the coaching app; `blog/hyrox-*` HYROX
event photos. The captions "HYROX Nice" and "Toronto podium" are not confirmed: do not write them.

Other files: YFF Academy logo (06/12/2026, from yff-academy-clean.png, white outline removed, black parts turned white for the dark site):
`logo-yff-academy-dark-44.png|webp` + `-88` (menu, 109×44 with 2x), `logo-yff-academy-dark-440.png|webp` (footer, 440×178),
`logo-yff-academy.png|webp` (original colours for light backgrounds, 1000×405, schema logo), `logo-yff-mark.png|webp`
(phoenix only, 168×168, contact window); favicons and app icons in `/assets/icons/` use the phoenix on #0a0a0a. `logo-paris-descartes.jpg|webp`
(360×130), `logo-crossfit.jpg|webp` (360×132), `icon-{anatomy,badge,health,muscle,quality,savings,strength,weightloss}.png|webp`
(112×112), `og-yff-coaching.jpg` (1200×630). Official HYROX logo (Yohan is a certified HYROX coach, 06/12/2026): `logo-hyrox.svg` (vector, white), `logo-hyrox-260|520.png|webp` (white, 520×72 at 2x) and `logo-hyrox-dark-340.png|webp` (dark, for the about credentials row). No disclaimer text next to it.
Icons and favicons: `/favicon.ico`, `/assets/icons/*`. Font: `/assets/fonts/montserrat-latin-var.woff2` (weights 300–900).

Originals of every image, the removed root files and the old `js/i18n.js` (English and French texts of the old
home page; also `git show adfbebc:js/i18n.js`) are in `~/Documents/Perso/YFF-sauvegarde-site/`.

## Before the site goes live

The root-absolute paths need the site at the root of its domain. Under the old GitHub address (project sub-folder)
styles and images would not load: push `main` only together with the custom domain (`CNAME`).
