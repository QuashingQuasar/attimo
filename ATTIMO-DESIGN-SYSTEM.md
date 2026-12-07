# Attimo Design System

Reference for Claude Code and any AI-assisted development on attimo-oil.com.

**Rewritten 2026-09-21 by auditing the live site (home, product, both hubs, blog, quiz) and the component source.** The
previous version was incomplete and caused real mistakes (Space Grotesk in
headings, two fonts inside one heading, invented FAQ markup). Where this file
and your instinct disagree, this file wins. Where this file and the live site
disagree, **the live site wins — go read it and update this file.**

---

## 1. The three fonts, and where each one goes

This is the rule that gets broken most. Read it twice.

| Font | Used for | Never used for |
|---|---|---|
| **UDC Working Man Sans** | **Every H1 and H2 on the site, without exception.** Also: eyebrow labels, buttons, H3s in content cards, numeric/stat labels. | Body copy, paragraphs. |
| **Space Grotesk** | Body text, paragraphs, lead-ins, table cells, FAQ answers, UI text. | **Headings. Ever.** |
| **Beverly Drive** (script) | Whole decorative elements only: product/variety names ("Coratina d'Italia"), the Testimonials heading, the default FAQ heading, the "vs" connector in "ATTIMO *vs* Others", header flourishes. | Emphasising a phrase inside a content heading. |

**Absolute rules:**

1. **Never mix two fonts inside one heading.** A heading is set in one typeface.
   The single exception that exists on the site is the one-word connector "vs" —
   do not generalise from it.
2. **Never set a heading in Space Grotesk.**
3. **Do not reach for Beverly Drive unless you are copying an existing usage.**
   If you are unsure whether it belongs, it does not. Default to UDC.
4. **Headings never end in a full stop.** Live examples: "Why our polyphenols
   stay high", "Don't take our word for it", "The compounds that matter".

### Measured values from the live site

```
H1   UDC Working Man Sans · weight 300 · clamp(2rem, 3.5vw, 3.7rem)
     letter-spacing ≈ -0.025em (tracking-tight) · line-height 1.0–1.05
H2   UDC Working Man Sans · weight 300 (or 700 for punchier sections)
     clamp(1.9rem, 3vw, 3.2rem) · letter-spacing ≈ -0.025em · line-height 1.05
H3   UDC Working Man Sans weight 700 ≈ 14–18px for content cards
     Beverly Drive ≈ 28px, letter-spacing 0.04em for product names
Eyebrow / label
     UDC Working Man Sans · weight 700 · 14px · UPPERCASE · letter-spacing ≈ 0.15em
     colour: #CDDB2D on dark, #1B4229 at 55% on cream
     (Raised from 11.5px/0.22em on 2026-09-21 — Gilles: "way too small, it's
     fucking unreadable." If an eyebrow is on the page it has to be legible.)
Body UDC → no. Space Grotesk · 16–19px · normal letter-spacing
     colour rgba(27,66,41,0.78) on cream, rgba(255,250,234,0.78) on green
Lead Space Grotesk · clamp(1.05rem, 1.25vw, 1.3rem)
```

Fallbacks for standalone HTML outside the repo: Beverly Drive → Caveat,
UDC Working Man Sans → Oswald (both Google Fonts).

### Header writing style — audited across every page

**Two registers. Pick by page type before you write a single header.**

**1. Brand pages** (home, product, hubs) — short: two to six words, almost never
a full sentence. This is the register the live examples below are in.

**2. Landing and authority pages** (`/polyphenol-methods` and anything built to
argue a case) — Gilles's own landing-page workshop governs, and it produces
**longer, fully descriptive headers**: a value proposition plus a hook that kills
an objection or lands a number. "Compare two olive oils on polyphenols, even when
their labels use different tests." Twelve words, and correct. The rules live in
`~/.claude/projects/-Users-gillesdc/memory/feedback_landing_page_rules.md`,
extracted from `LandingPages2026.pdf` — **read that file before writing headers
for this kind of page.**

What both registers share, and what AI drafts break every time: the header states
the point rather than teasing it. Every header is a step in the argument, so
someone scanning the page reads the whole case off the headers alone. Curiosity-gap
headers and abstract noun-pairs ("The biggest number is not the best oil", "A
bigger total, fewer compounds") are wrong in both registers.

Live brand-page examples, verbatim:

> The "extra virgin" lie · ATTIMO vs Others · Word from the street ·
> This year's harvest · How we harvest · What early harvest tastes like ·
> From grove to bottle · Shop Fresh Harvest · Why our polyphenols stay high ·
> Don't take our word for it · The compounds that matter

Rules that follow, and that AI-written drafts break every time:

1. **No trailing full stop.** Zero headers across the whole site end in one.
2. **Short — on brand pages.** If a brand-page header runs past about six words it
   is probably a sentence that belongs in the lead paragraph instead. This rule
   does **not** apply to landing/authority pages; see register 2 above.
3. **State a position, don't tease.** "The 'extra virgin' lie" takes a side.
   Curiosity-gap headers that withhold the point ("The compounds that actually
   matter", "What no lab can tell you yet") are wrong for this brand.
4. **Plain words.** "How we harvest", not "Our harvesting methodology".

### Recurring section patterns

Several blocks repeat across pages and should be reused rather than reinvented:
`ATTIMO vs Others` (home, product, early-harvest hub), `Word from the street`
(testimonials), `Frequently Asked Questions`, `From grove to bottle`. Pages are
long and made of many short sections — the homepage has 10, the early-harvest
hub 15.

---

## 2. Colours

| Token | Hex | Usage |
|---|---|---|
| Cream | `#FFFAEA` | Default page background in light. Never white. |
| Cream (alt) | `#FFFCEB` | Occasional second cream for adjacent sections. |
| Green | `#1B4229` | Primary. Text on cream, dark section backgrounds, navbar, footer. |
| Deep green | `#10221B` | Near-black green for the darkest sections (hero bands). |
| Chartreuse | `#CDDB2D` | CTAs, accents, eyebrow text on dark, occasional full section background. |
| Lime | `#B3E58C` | Soft accent sections and highlight chips. |
| Amber | `#ECA948` | Nocellara's warm accent. Variety-specific only. |

**Light and dark (since Dec 2026).** The site has a dark mode that follows the
visitor: the device setting, or the switch in the header (saved per browser).
Colours are tokens, so a page renders once for both themes:

- Brand tokens live in `src/astro/styles/global.css` (`--page`, `--surface`,
  `--ink`, `--line-strong`, `--tile` and the rest). Their light values are the
  colours in the table above. Dark: page `#0f2417` (the brand green deepened),
  cards `#203426`, text cream; green bands and chartreuse stay.
- Product pages in the season-2 look write per-oil tokens (`src/lib/theme.ts`):
  each oil's ink, field and print colour in light; the ink deepened, a lifted
  surface and the print colour in dark.
- New code uses the tokens (`var(--ink)`, `var(--page)`, `var(--surface)`),
  never a hard-coded cream or green for text, page or card backgrounds.
- A coloured card (chartreuse, lime, an oil field) stays light in dark: paint
  it inline or add `.theme-light`, and its text stays green.
- A page that must stay light carries a `.theme-off` element (the 25/26
  product pages until the new design replaces them).
- Check every text/background pair in both themes before shipping.

**Contrast rules — these were violated and produced unreadable output:**

- Never put green text on a green background, at any opacity.
- Never put a chartreuse heading on a cream background (it vanishes).
- On `#1B4229` sections: headings `#FFFAEA` or `#CDDB2D`, body
  `rgba(255,250,234,0.78–0.85)`.
- On cream sections: headings `#1B4229`, body `rgba(27,66,41,0.78)`.
- Card on cream = white `#FFFFFF` with a `#1B4229` border, or
  `rgba(27,66,41,0.05)` fill. Card on green = `rgba(255,250,234,0.07)`.
- Before shipping, check every text/background pair for actual contrast.

---

## 3. Buttons and CTAs

```
Font       UDC Working Man Sans (not Space Grotesk)
Radius     8px for rectangular CTAs · 9999px for pill selectors
Primary    background #CDDB2D · text #1B4229
Secondary  background #1B4229 · text #FFFAEA
Ghost      transparent · text rgba(27,66,41,0.55) · used for inactive pills
Size       15–19px · letter-spacing ≈ 0.05em · generous padding
```

Chartreuse-on-green or green-on-cream. Never reverse chartreuse text onto cream.

---

## 4. Reuse components, do not invent markup

Before building any block, check whether it already exists. Inventing a parallel
implementation is itself a design-system violation.

| Need | Use | Notes |
|---|---|---|
| FAQ | `src/components/FAQ.tsx` | Accepts `items`, `heading`, `headingFontFamily`. Radix accordion, white cards with `#1B4229` border on a cream section, `max-w-4xl`. **Do not hand-roll `<details>`.** |
| Header | `src/components/Header.tsx` (React, `forceScrolled`) or `src/astro/components/Header.astro` (static) | |
| Footer | `src/astro/components/Footer.astro` | Locale-aware. |
| Layout + SEO | `src/astro/layouts/BaseLayout.astro` | Handles canonical, hreflang, JSON-LD, announce bar. |
| Product widgets | `OilProductWidgets.tsx`, `BundleWidgets.tsx` | |
| Comparison blocks | `PolyphenolComparison.tsx`, `OilComparison.tsx` | **Both are hard-wired.** `PolyphenolComparison` renders four fixed bars (avg 180 · EU 250 · Blueprint 400 · ATTIMO) with dictionary tooltips; `OilComparison` renders a fixed ATTIMO-vs-supermarket feature table. Neither accepts arbitrary series. For other data, copy the visual language below rather than bending the component. |

### Bar chart language (from `PolyphenolComparison`)

Do not invent a track-and-fill bar. The site's bars are:

```
Bar        h-16 (h-14 on small), rounded-lg, the label sits INSIDE the bar
Label      cream text, UDC for ATTIMO's own bar, Space Grotesk for others
Value      OUTSIDE the bar, to the right, bold, #1B4229
Ramp       #A8B88F → #8A9B6F → #5C6E45 → #1B4229, ATTIMO always darkest
```

### Table language (from `OilComparison`)

```
Header rule   2px dashed #1B4229
Row rule      1px dashed #1B4229
Highlight     the ATTIMO column sits on #B3E58C (lime)
Row labels    UDC Working Man Sans · values Space Grotesk
Marks         tick = #1A431D circle with a #B3E58C check; cross = #E53935 circle
```

Closest full-page pattern for a content/authority page:
`src/astro/react-pages/HighPolyphenolPage.tsx` with
`src/lib/highPolyphenolHubContent.tsx`.

---

## 5. Layout

- Section rhythm alternates cream and green; deep green and lime appear for
  emphasis bands. Each section should read as its own screen.
- Containers: `container mx-auto px-6`, `max-w-4xl` for text, `max-w-5xl`/`6xl`
  for grids and tables.
- Generous vertical padding. Do not crowd.
- Mobile-first: default, then `md:`, then `lg:`.
- No transform/scale for sizing; use native sizing.
- **Tables must fit without horizontal scrolling on desktop.** If a table needs
  more than ~7 columns, split it, stack it into cards on mobile, or drop columns
  that do not serve the reader.

---

## 6. Checklist before shipping a new page

1. `var(--page)` background (cream in light), never white; checked in dark too.
2. Every H1/H2 in UDC Working Man Sans, one font per heading, no trailing period.
3. Body in Space Grotesk, 16px+.
4. Beverly Drive only where an existing component already uses it.
5. Every text/background pair contrast-checked; no green-on-green.
6. Existing components reused rather than re-implemented.
7. CTAs chartreuse with green text, UDC, 8px radius.
8. No new colours; new tokens only with a light value equal to an existing colour and a dark value.
9. Compare against the live site before calling it done.
10. For a landing or authority page, every header re-read against
    `feedback_landing_page_rules.md` — value prop plus hook, descriptive, and the
    headers alone carry the argument when scanned.
