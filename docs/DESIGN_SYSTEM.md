# DESIGN SYSTEM

Tokens, type scale, spacing, primitives and the verified contrast table.

**Status: implemented in Sprint 1.** Every value below is in the code — CSS variables in
`app/globals.css`, mapped into Tailwind by `tailwind.config.ts`. Tailwind never defines a colour of
its own.

Every colour is sampled from `brand/logo/nebsam_transparent_logo.png` or computed from a sampled
value. Every ratio was calculated to the WCAG relative-luminance formula, not estimated.

Direction record: `docs/decisions/ADR-0002-visual-direction.md`.

---

## 1. What the logo actually contains

The master asset is a 1254×1254 PNG, 625 KB, decoded and pixel-sampled directly:

| Colour | Coverage | Role in the artwork |
|---|---|---|
| `#85A4D2` | **33%** of opaque pixels | the rounded-rectangle **plaque background** |
| `#020189` | 71,574 px | the **NEBSAM** wordmark |
| `#D08833` | 5,244 px | the **satellite signal arcs** — the only warm accent |
| `#FFFFFF` | — | the "Digital Solutions (K) Ltd" lockup |

Three consequences that shape the whole system:

**The plaque fill is part of the artwork.** Despite the filename only the corners are transparent, so
the logo cannot sit on the navy ground. The header gives it a light chip until mono variants exist
(register **V37**). That is a constraint handled honestly, not a flourish.

**`#85A4D2` cannot carry text on white** — 2.55:1. Surfaces and illustration only.

**The logo's own accent is warm.** Brief 6.2 specifies an electric-blue signal accent and that is
what `brand-signal` is. But the mark already contains a colour that exists to depict transmission,
so `#D08833` — lifted to `#E8A33D` for legibility — became `state-warn`, which is what the signature
element turns amber with. The accent is earned from the brand rather than imported.

---

## 2. Colour tokens

Token names are fixed by brief PART 6.2.

### 2.1 Brand

| Token | Value | Role |
|---|---|---|
| `brand-navy` | `#0A0E36` | Ground for dark sections. Derived from the wordmark, kept **chromatic** rather than sanded into a corporate navy |
| `brand-navy-raised` | `#121741` | Raised surfaces on dark — the readout panel |
| `brand-blue` | `#020189` | **Sampled.** The wordmark, unmodified. Display type on paper |
| `brand-blue-light` | `#85A4D2` | **Sampled.** The plaque. **Surfaces and illustration only** |
| `brand-signal` | `#3D8BFF` | Interactive accent **on dark sections only** |
| `brand-signal-ink` | `#1857C4` | Interactive accent on light **and every primary button fill** |

**The signal splits in two because no single blue passes as text on both grounds.** `#3D8BFF` is
5.61:1 on navy and 3.01:1 on paper; `#1857C4` is the reverse. Rather than compromise both, the token
is two values with an explicit rule about which ground each serves.

### 2.2 Surfaces and ink

| Token | Value | Use |
|---|---|---|
| `ink` | `#0F1620` | Near-black with a blue cast — never pure `#000` |
| `surface` | `#FFFFFF` | Light sections |
| `surface-raised` | `#F1F4FA` | "Blueprint paper" — cool, deliberately not cream |
| `surface-inverse` | `#0A0E36` | Dark sections |

### 2.3 Borders — two kinds, two obligations

| Token | Value | Use | Obligation |
|---|---|---|---|
| `border-hairline` | `#DFE5F0` | Decorative rules on light | none |
| `border-strong` | `#7E879B` | Input borders, meaningful boundaries on light | **≥ 3:1** |
| `border-hairline-inverse` | `#1E2450` | Decorative rules on dark | none |
| `border-strong-inverse` | `#5A6B94` | Meaningful boundaries on dark | **≥ 3:1** |

Conflating these is how a design system fails an audit: a 1.26:1 hairline is correct for a divider
and illegal for an input border.

### 2.4 Text

| Token | Value | On |
|---|---|---|
| `text-primary` | `#0F1620` | light |
| `text-secondary` | `#4C5A75` | light |
| `text-inverse` | `#FFFFFF` | dark |
| `text-secondary-inverse` | `#C3CEEA` | dark |

### 2.5 State — telemetry only

**A control is never these colours.** They report status, they do not afford interaction.

| Token | Dark | Light |
|---|---|---|
| `state-ok` | `#3FD79B` | `state-ok-ink` `#0A7350` |
| `state-warn` | `#E8A33D` | `state-warn-ink` `#8A5406` |
| `state-alert` | `#FF7A66` | `state-alert-ink` `#B62D1B` |

**The rule that keeps the palette from turning to mush: electric blue is interface, amber is signal.**

---

## 3. Verified contrast table

Body text needs 4.5:1; large text (≥ 24px, or ≥ 19px bold) and meaningful non-text UI need 3:1.

### 3.1 Text pairings used on the page

| Foreground | Background | Ratio | Verdict |
|---|---|---|---|
| `#FFFFFF` h1/display | `brand-navy` | **18.60** | AAA |
| `#C3CEEA` body-lg, eyebrow | `brand-navy` | **11.81** | AAA |
| `#E8A33D` eyebrow dot | `brand-navy` | **8.62** | AAA |
| `#FFFFFF` readout value | `brand-navy-raised` | **17.15** | AAA |
| `#C3CEEA` readout label | `brand-navy-raised` | **10.89** | AAA |
| `#3FD79B` ok status | `brand-navy-raised` | **9.31** | AAA |
| `#E8A33D` warn status | `brand-navy-raised` | **7.95** | AAA |
| `#020189` "Complies." | `surface-raised` | **13.93** | AAA |
| `#0F1620` body | `surface-raised` | **16.49** | AAA |
| `#4C5A75` body-secondary, badge | `surface-raised` | **6.30** | AA |
| `#0A7350` "Complies" mono | `surface-raised` | **5.32** | AA |

### 3.2 Every button variant

| Variant | Foreground | Background | Ratio | Need | |
|---|---|---|---|---|---|
| primary — label (both grounds) | `#FFFFFF` | `#1857C4` | **6.56** | 4.5 | PASS |
| primary — hover | `#FFFFFF` | `#134AA8` | **8.16** | 4.5 | PASS |
| primary — fill boundary vs paper | `#1857C4` | `#F1F4FA` | **5.96** | 3.0 | PASS |
| primary — hairline boundary vs navy | `#3D8BFF` | `#0A0E36` | **5.61** | 3.0 | PASS |
| secondary on paper — label | `#0F1620` | `#F1F4FA` | **16.49** | 4.5 | PASS |
| secondary on paper — border | `#7E879B` | `#F1F4FA` | **3.27** | 3.0 | PASS |
| secondary on navy — label | `#FFFFFF` | `#0A0E36` | **18.60** | 4.5 | PASS |
| secondary on navy — border | `#5A6B94` | `#0A0E36` | **3.51** | 3.0 | PASS |
| secondary on navy — hover fill | `#FFFFFF` | `#121741` | **17.15** | 4.5 | PASS |
| ghost on paper — label | `#1857C4` | `#F1F4FA` | **5.96** | 4.5 | PASS |
| ghost on navy — label | `#3D8BFF` | `#0A0E36` | **5.61** | 4.5 | PASS |
| **disabled primary (50% opacity)** | `#8BABE2` | `#F1F4FA` | **2.11** | — | **exempt** |

> **The disabled row is a real weak spot, recorded rather than hidden.** WCAG 1.4.3 exempts inactive
> components, so `disabled:opacity-50` is legal. It is still poor. When forms ship in Sprint 2,
> disabled gets explicit tokens instead of an opacity multiplier.

### 3.3 Focus ring

The ring follows the **section**, never the component, and always carries a 2px offset.

| | Ring | On | Ratio |
|---|---|---|---|
| Light sections | `#1857C4` | `#F1F4FA` | **5.96** |
| Light sections | `#1857C4` | `#FFFFFF` | **6.56** |
| Dark sections | `#3D8BFF` | `#0A0E36` | **5.61** |

> `#3D8BFF` sitting **on** a `#1857C4` primary fill is **1.98:1**. The offset is not cosmetic — it is
> what puts the ring on the section background and makes it legal. Verified in the browser.

### 3.4 Combinations that fail — recorded so they are not attempted

| Foreground | Background | Ratio | Rule |
|---|---|---|---|
| `brand-blue-light` `#85A4D2` | white | **2.55** | never text on light |
| `state-warn` `#E8A33D` | white | **2.90** | use `state-warn-ink` on light |
| `brand-signal` `#3D8BFF` | paper | **3.01** | dark sections only |
| `border-hairline` `#DFE5F0` | paper | 1.15 | decorative rules only |
| `border-hairline-inverse` `#1E2450` | navy | 1.26 | decorative rules only |

### 3.5 Dimmed text in the pinned stage (ADR-0006)

Inactive steps are dimmed with opacity only, to `STAGE.inactiveOpacity` = **0.6**, and a dimmed step is
still content, so it must still clear 4.5:1. Ratios are for the foreground alpha-blended onto the
ground at 0.6, computed to the WCAG formula; the same script reproduces every full-opacity ratio in
§3.1 exactly.

| Foreground at 0.6 | Ground | Ratio | Minimum opacity for 4.5 | Verdict |
|---|---|---|---|---|
| `text-inverse` `#FFFFFF` | `brand-navy` | **7.07** | 0.46 | PASS |
| `text-secondary-inverse` `#C3CEEA` | `brand-navy` | **4.86** | 0.58 | PASS |
| `state-warn` `#E8A33D` | `brand-navy` | **3.71** | 0.69 | **FAIL: active step only** |
| `brand-signal` `#3D8BFF` (links) | `brand-navy` | **2.78** | 0.87 | **FAIL**: so step links are `text-inverse`, underlined (Sprint 14; found by axe, missing from this table until then) |
| `text-primary` `#0F1620` | `surface-raised` | **4.61** | 0.60 | pass, at the floor |
| `text-secondary` `#4C5A75` | `surface-raised` | **2.65** | 0.86 | **FAIL** |

Two rules follow, and they are why 0.6 is safe: **the stage sits on the dark ground**, and **state
colours appear only in the active step**. The progress rail's fill is `text-secondary-inverse` on
navy (11.81) and its track `border-hairline-inverse` (1.26, decorative).

### 3.6 Glass and cards (ADR-0008)

Glass is measured against the WORST backdrop it can cross, which is white: blur only averages what
is behind. Ratios are for the foreground on navy `#0A0E36` at the stated opacity, composited over
`#FFFFFF`.

| Foreground | Glass | Ratio | Needs | Verdict |
|---|---|---|---|---|
| `text-inverse` `#FFFFFF` | navy 85% (header ≥1024px, menu sheet ≥640px) | **12.32** | 4.5 | PASS |
| `text-secondary-inverse` `#C3CEEA` | navy 85% | **7.82** | 4.5 | PASS |
| focus ring `brand-signal` `#3D8BFF` | navy 85% | **3.72** | 3 | PASS |
| `border-strong-inverse` `#5A6B94` | navy 85% | **2.33** | 3 | **FAIL: no outlined control on 85% glass** |
| `border-strong-inverse` `#5A6B94` | navy 96% (header <1024px) | **3.22** | 3 | PASS |
| focus ring `brand-signal` `#3D8BFF` | navy 72% | **2.32** | 3 | **FAIL: why 85% is the floor** |

The fourth row is why the header is near-solid below 1024px, where the outlined menu button shows,
and why the cookie notice (outlined Decline button) stays solid.

**The product buy bar** (`.glass-bar`, phones only, Sprint 16) is the same 96% with no blur, and a
`border-strong-inverse` top edge. Composited over white, its ground is `#14183E`:

| Foreground | Glass | Ratio | Needs | Verdict |
|---|---|---|---|---|
| `text-inverse` `#FFFFFF` product name | navy 96% | **17.12** | 4.5 | PASS |
| `text-secondary-inverse` `#C3CEEA` price | navy 96% | **10.87** | 4.5 | PASS |
| focus ring and primary hairline `brand-signal` `#3D8BFF` | navy 96% | **5.16** | 3 | PASS |
| `border-strong-inverse` `#5A6B94` top edge | navy 96% | **3.23** | 3 | PASS |
| primary fill `#1857C4` | navy 96% | 2.61 | — | the fill alone is not the boundary; the `#3D8BFF` hairline is, as on every dark ground |

Cards: the light card is white, so every light-ground ratio in §3.1 applies unchanged (`text-secondary`
6.94, `brand-signal-ink` 6.56). The dark card is `brand-navy-raised` `#121741`:

| Foreground | Background | Ratio | Verdict |
|---|---|---|---|
| `text-inverse` `#FFFFFF` | `brand-navy-raised` | **17.15** | PASS |
| `text-secondary-inverse` `#C3CEEA` | `brand-navy-raised` | **10.89** | PASS |
| focus ring / primary hairline `#3D8BFF` | `brand-navy-raised` | **5.17** | PASS |
| `brand-navy-raised` card | `brand-navy` ground | 1.08 | surface step only; the hairline and top highlight carry the edge |

Image placeholder (4 Oct 2026). The caption sits on a solid patch of the ground, so the grid never
runs behind the text:

| Foreground | Background | Ratio | Verdict |
|---|---|---|---|
| `text-secondary` `#4C5A75` caption | `surface-raised` `#F1F4FA` | **6.30** | PASS |
| `state-warn-ink` `#8A5406` shot-list note (development only) | `surface-raised` | **5.69** | PASS |
| `border-hairline` grid | `surface-raised` | decorative | no ratio required |

Photographs and the Sprint 12n Home sections (4 Oct 2026). **No text sits on an unscreened photo**:
the hero's text column ends inside the scrim's solid part (`.hero-copy`, measured at 56% of the
viewport at 1024 and 1440), and its overlay panel is solid. So these are plain pairings:

| Foreground | Background | Ratio | Verdict |
|---|---|---|---|
| `text-inverse` hero headline | solid scrim, `brand-navy` | **18.60** | PASS |
| `text-secondary-inverse` hero sub-line and Shop text | `brand-navy` | **11.81** | PASS |
| `brand-signal` "All products" link | `brand-navy` | **5.61** | PASS |
| overlay values `text-inverse` / labels `text-secondary-inverse` / "Reporting" `state-ok` | solid `brand-navy-raised` panel | **17.15 / 10.89 / 9.31** | PASS |
| `brand-signal-ink` "All articles" link | `surface-raised` (Resources) | **5.96** | PASS |
| `text-primary` article titles | `surface-raised` | **16.49** | PASS |

The eSeals page (Sprint 17, 9 Dec 2026). It uses no new token and no glass; the phone call bar
is `.glass-bar`, already measured above. New pairings only:

| Foreground | Background | Ratio | Verdict |
|---|---|---|---|
| `brand-signal` "Stage n" labels | `brand-navy-raised` (the five stages) | **5.17** | PASS |
| `text-secondary-inverse` stage text / `text-inverse` stage titles | `brand-navy-raised` | **10.89 / 17.15** | PASS |
| `brand-signal` step numerals | `brand-navy` | **5.61** | PASS |
| `brand-signal-ink` station `tel:` links | `surface-raised` | **5.96** | PASS |
| `brand-signal-ink` "Rule n" labels, KRA links | `surface` | **6.56** | PASS |
| `state-warn` rule beside the arming/disarming notes | `brand-navy` | 8.62 | decorative; the text carries the note |
| `state-warn` rule on the notice banner | `surface-raised` | 1.96 | decorative only: the "Notice" label and the text carry the meaning, so no ratio is required |

---

## 4. Typography

**Two families, two files delivered** — against a PART 14 budget of three.

| Role | Face | Cut | Loaded |
|---|---|---|---|
| Display | **Archivo** | `wdth 118`, weight 700, `-0.02em` | variable, 1 file |
| Display-tight | **Archivo** | `wdth 112`, weight 600 | same file |
| Body | **Archivo** | `wdth 100`, weight 400–500 | same file |
| Telemetry | **IBM Plex Mono** | weight 500 | 1 file |

Display and body are the same superfamily separated by **optical width**, not by a second family.
Archivo carries a `wdth` axis, so one variable file gives both cuts. This is the typographic idea of
the site and it is also why the pairing costs one file instead of two.

**The logo's own typeface is not a reference.** The wordmark is a casual rounded face; the site does
not imitate it.

**Self-hosted since Sprint 4.** The faces were moved off `next/font`, which emits no
`<link rel="preload" as="font">` (register V41), to `public/fonts/`. `app/globals.css` declares eight
woff2 files as unicode-range subsets; an English or Kiswahili page fetches exactly **2**, and
`app/layout.tsx` preloads exactly those two: the Archivo latin **core** (45,456 B) and the IBM Plex
Mono latin **core** (7,152 B). Until V47 (29 September 2026) they were the full latin files, 90,096 B
and 10,060 B. Archivo now omits the condensed half of its width axis (62–100%, unused), and each
latin face is split into a preloaded core and a **rest** file fetched only for a page using an
accented Latin-1 letter or a rarer symbol. Both changes are pixel-identical at every weight and width
the site sets; `scripts/fonts/build-webfonts.py` rebuilds them deterministically from upstream. `font-display: swap` is set, and the metric-matched `Archivo Fallback` / `IBM Plex Mono
Fallback` faces (values copied from what `next/font` computed) are why the swap does not shift the
layout.

### 4.1 Type scale

1.200 mobile / 1.250 desktop. Body never below 16px.

| Step | Mobile | Desktop | Use |
|---|---|---|---|
| `display` | 36 | 60 | Hero and section openers, once each |
| `h1` | 30 | 44 | One per page |
| `h2` | 25 | 34 | Section |
| `h3` | 21 | 26 | Subsection |
| `body-lg` | 18 | 19 | Lead paragraph |
| `body` | 16 | 17 | Default |
| `body-sm` | 14 | 15 | Secondary, captions |
| `mono` | 14 | 15 | Telemetry, specs, order numbers |
| `label` | 12 | 12 | Mono eyebrows, 0.08em, uppercase |

Line height 1.5–1.6 body, 1.02–1.15 display. Measure capped at `max-w-prose` (62ch).

---

## 5. Spacing, radius, elevation

**Spacing** — 4px base: `4 8 12 16 24 32 48 64 96 128`. Section padding `4rem` mobile / `6rem`
desktop (`py-section`, `py-section-lg`).

**Radius — instruments are not rounded.** Revised down from the Sprint 0 draft, which used the
default 4/8/12 scale everyone ships.

| Token | Value | Use |
|---|---|---|
| `radius-data` | **2px** | telemetry surfaces, spec tables, badges |
| `radius-control` | **6px** | buttons, inputs |
| `radius-panel` | **10px** | large panels |

Not `0` — that is the broadsheet default brief 6.3 also warns against.

**Elevation** — dark sections use borders and a raised surface rather than shadow; shadow on navy
reads as smudge. Since ADR-0008 one shadow exists, `--shadow-card`, on LIGHT cards only: a 1px
contact shadow plus a soft 32px lift, tinted navy. The dark card lifts with a hairline, the raised
fill and a 1px inset top highlight, never an outer shadow.

---

## 6. Primitives — built in Sprint 1

| Primitive | File | Notes |
|---|---|---|
| `Button` / `ButtonLink` | `components/ui/button.tsx` | primary / secondary / ghost, md / lg, 44px min target; 1px press eased at the 120ms press token since T5 (`press-feedback`) |
| `Section` | `components/layout/section.tsx` | light / paper / dark; sets `data-section` |
| `Shell` | same | the measure, `max-w-shell` |
| `Eyebrow` | same | mono structural label |
| `Field` | `components/ui/field.tsx` | visible label, `aria-describedby`, `role="alert"` errors |
| `Badge` | `components/ui/badge.tsx` | factual marker only |
| `Reveal` | `components/motion/reveal.tsx` | Level 2 |
| `useReducedMotion` | `components/motion/use-reduced-motion.ts` | defaults to reduced |
| `SignalReadout` | `components/telemetry/signal-readout.tsx` | the signature element; `inline` or `stage` variant (T4) |
| `PinnedSequence` | `components/motion/pinned-sequence.tsx` | Level 4 pinned stage, ADR-0006. Sprint 12b T3; `spans` added in T4 |
| `TelemetryPanel` | `components/home/telemetry-panel.tsx` | static instrument face for the home set piece's frames 1–4; same panel, plate and mono rows as the readout; no amber |
| `EnquirySuccess` | `components/forms/enquiry-success.tsx` | the confirmation that replaces an enquiry form; takes focus on its heading so it is read out, and settles in (`enter-rise`). T5 |
| `Card` | `components/ui/card.tsx` | ADR-0008. `tone` light / dark, follows the ground; `as` for the element (`li` for branches). Server Component. Styles in `components/ui/surfaces.css` |
| `ZoomImage` | `components/ui/zoom-image.tsx` | `next/image` in a clipping frame with hover zoom, `whole` (CSS only) or `area` (2× loupe, `ZoomArea` client component). `cover={false}` for documents; `afterLoad` defers the photo until the page has loaded (`AfterLoad`). No blur placeholder; the frame's `surface-raised` ground stands in. Styles in `components/ui/media.css`; motion in ANIMATION_SYSTEM Level 1. 4 Oct 2026 |
| `ImagePlaceholder` | `components/ui/image-placeholder.tsx` | Brief PART 18. Blueprint-paper block (surface-raised + 24px hairline grid) with a mono caption; the shot-list note shows in development only. Every use is in the ASSET_MAP shot list. 4 Oct 2026 |
| `BranchMedia` | `components/about/branch-media.tsx` | The branch card's 16:9 photo, bled to the card edge, from `BRANCH_PHOTOS` in `lib/media/branches.ts`; the branch `ImagePlaceholder` where there is none |
| `HeroPhoto` | `components/home/hero-photo.tsx` | ADR-0009. One art-directed `<picture>` (4:5 / 16:9) that sits under the hero text below `lg` and fills the hero behind a solid-then-fading navy scrim from `lg`; the solid `TelemetryPanel` overlay with its caption inside. `.hero-copy` caps the text inside the solid part. 12n |
| `ProductHero` / `ProductPhoto` | `components/product/product-{hero,photo}.tsx` | 12o. The product title band. With a photo: photo left (2x loupe, "Hover to magnify" for hover-capable pointers only), name, summary and buy box right; on phones text and buy box first, then the photo, capped at 18rem and loaded after the page. Without a photo: the original summary and buy box |
| `PhotoBand` | `components/ui/photo-band.tsx` | 12p. The page photo band: 4:5 / 3:2, contained to 56rem, after load, `padTop` when it follows a section of another ground. Used by `SolutionPhoto`, industry pages (after "What applies to this sector") and About (after the first section). Always below the fold on a 412×823 phone, measured on every page that has one |
| `SolutionPhoto` | `components/solution/solution-photo.tsx` | 12o. The solution band after "What it is" (not under the title: below the fold on phones). 4:5 / 3:2, contained to 56rem, after load. Two of nine (V90) |
| `SetupChooser` | `components/home/setup-chooser.tsx` | Sprint 16. "Find your setup": four `Card`s (private car, matatu or PSV, trucks and a fleet, cargo and containers), each a discrete choice the reader acts on, not a list to compare. An 88px photo thumbnail after load (alt empty: the heading names it), the solutions and the industry as links, and a WhatsApp message written for that reader. Server Component |
| `StickyBuyBar` | `components/product/sticky-buy-bar.tsx` | Sprint 16, phones only (`md:hidden`). Slides up once the buy box (`#buy-box`) has gone above the screen, with the name, the price and the buy box's own action: "Add to cart" (then "View cart", announced), or "Price on WhatsApp". `.glass-bar` (§3.6). Closed means `visibility: hidden`, out of the tab order. Keeps a focused element clear of itself (WCAG 2.4.11), steps aside for the cookie bar, and moves the floating WhatsApp button |
| `OnThisPage` | `components/layout/on-this-page.tsx` | Sprint 16. Jump links, server-rendered, no JavaScript. `inline`: one row under a solution page's hero. `aside`: a closed `<details>` on phones and a sticky column from `lg` on the legal pages. Shown only with two or more sections. No current-section highlight: it cost ~150ms LCP (PERFORMANCE_BASELINE §21) |
| `ProofBand` logo row | `components/home/proof-band.tsx` | Sprint 16. A static row of client logos, only paths under `/clients/` and only rows with `permission_confirmed`. Nothing renders until one client has said yes in writing (CLIENT_PERMISSIONS.md). No marquee, no cards |
| Home previews | `components/home/{solutions,shop,industries,resources}-preview.tsx` | 12n. Solutions: one held photo beside a ruled list (grid areas put the heading first on phones). Shop: four products, photo on white, no card chrome. Industries: a scroll-snap row below `lg`, six across from `lg`. Resources: one lead article and two rows. All composed differently on purpose (brief 6.6) |

**`Card` exists since ADR-0008 (29 September 2026), and only where a surface genuinely needs it:**
branch cards (brief 9.5), the product buy box, download cards once there are documents, and since
Sprint 16 the four "Find your setup" choices on Home (four different readers, each picking one). Brief
6.6 still prohibits uniform rounded-card grids, so the catalogue, blog, hardware lists, spec tables
and FAQs stay ruled lists. A card is for a discrete thing the reader acts on, not for a list meant
to be compared.

### 6.1 `data-section` is the hook the system keys off

`Section` sets `data-section="dark" | "light"`. The focus ring, the secondary button border, the
ghost link colour and the eyebrow colour all read it. A component never has to be told which ground
it is on.

---

## 7. The signature element

**"Jamming"** — `components/telemetry/signal-readout.tsx`. Full rationale in ADR-0002.

The readout runs a four-phase sequence: healthy → degrading → jammed → **anti-jammer armed**. Since
Sprint 12b T4 it is the **peak of the homepage set piece** ("One vehicle, instrumented", beat 5), not
the hero, and plays once when the reader reaches it (memo D3b = b; `ANIMATION_SYSTEM.md` §3).

**Panel label contrast, measured in T4** (computed colour at `opacity: 0.7` composited over the
panel's `brand-navy-raised/70` on `brand-navy`): mono labels **6.22:1**, values **18.6:1**,
`state-ok` ("Complies", the resolved status) **10.1:1**, `state-warn` **8.62:1**; the stage caption on
navy **11.81:1**.

**The resolved state is the default rendered DOM.** It is what the server sends, what a crawler
reads, what renders with JS disabled, what a reduced-motion visitor sees, and where the sequence
ends. Verified by `curl` against the production build.

Hard rules from brief 6.5, all implemented:
- Plate is `KXX 000X` — not a valid Kenyan registration
- A permanent, non-small-print caption reads "Illustration — not live customer data"
- Never described as live customer data or real-time fleet status
- `aria-live="off"` so a screen reader is not narrated at by a decorative sequence

Domain detail that earns its place: a GSM jammer blocks the uplink, not GPS reception, so **GPS stays
healthy while GSM collapses**. That asymmetry is the honest picture.

---

## 8. Prohibited patterns (brief 6.6)

Uniform rounded-card grids · three-column feature blocks as the default answer · purple/blue AI
gradients · abstract blobs · glass on everything · pill buttons everywhere · giant centred headings
in every section · identical section rhythm · decorative icons that carry no meaning · stock
corporate handshakes · stock "African businessman with tablet" · 01/02/03 markers where the content
is not a sequence · motion for its own sake · emoji as UI iconography.

Also: not Inter with a purple gradient, and not the current AI-design cluster — cream with a
high-contrast serif and terracotta; near-black with one acid accent; fake-broadsheet hairline
columns.

---

## 9. Open items

| Item | Register |
|---|---|
| SVG logo plus horizontal, stacked, mono-white, mono-dark and favicon source | **V37** |
| Font preload: built in Sprint 4 (`app/layout.tsx`); the register row still reads OPEN | **V41** |
| Mobile navigation — the prototype hides nav below `md` with no menu yet | **V42** |
| Disabled control tokens instead of an opacity multiplier | Sprint 2 |
