# ASSET MAP

Inventory of image assets in the existing repository, plus the shot list of what is still missing.
Generated during setup. Re-run and update at each sprint that touches media.

> **Sprint 0 update (18 Aug 2026).** Certificate inspection is **complete** — see the privacy sweep
> below; the headline finding is three expired registrations, not a data exposure. The brand logo has
> been decoded and analysed (§ Brand asset). Two asset sets not previously inventoried are recorded
> below: the ECTS image set, and the fact that several product images do not map to any confirmed
> product name.

## Photography in use, and Kelvin's rules (4 Oct 2026)

**Rules, from Kelvin on 4 October 2026:**
- **Never use the old site's product photos.** Everything under "Products" in "What already exists"
  below (`sr-*`, `xlr-*`, the tracker, alarm and camera shots) is retired as a source. Product
  imagery comes only from photographs Nebsam supplies.
- **The old site's premises set shows the Mombasa branch:** `showroom`, `reception`, `main-entrance`,
  `service-bay` (and `customer-parking`, `customer-care`, same set), all 1280×720.
- Photographs zoom on hover (`ZoomImage`, DESIGN_SYSTEM §6).

Every photograph the site ships is registered in **`lib/media/<group>.ts`** (alt text, static import) and
listed in **`assets/photos/manifest.json`** (source, origin, crops, review). Files are made by
`scripts/images/prepare-photos.py` (ADR-0009); nothing hard-codes a path.

**Sprint 12n (4 Oct 2026): Kelvin's Drive folder "website pictures", 56 files**, reviewed one by
one (ADR-0009 §Context). In use after 12n, all under `assets/photos/`:

| File | Origin | Used on | Notes |
|---|---|---|---|
| `home/hero-dusk-highway-{wide,portrait}.jpg` | AI-generated | Home hero | Kelvin's choice of three. 16:9 from 640px, 4:5 below |
| `home/solutions-coastal-van-portrait.jpg` | AI-generated | Home Solutions | The mock phone screen is cropped out and its leader line healed out |
| `branches/nairobi-branch-hq-wide.jpg` | photograph | Nairobi branch card | Two plates blurred; three people too small to identify |
| `branches/mombasa-branch-entrance-wide.jpg` | photograph | Mombasa branch card | Old site's `main-entrance.jpeg`, unchanged, moved from `public/` in 12n |
| `branches/nakuru-branch-front-wide.jpg` | photograph | Nakuru branch card | Left half of a two-photo composite. Fascia prints a Mombasa number (V89) |
| `industries/*-portrait.jpg` (6) | AI-generated | Home industries row | Logistics, PSV, fuel and hazardous, school transport (no children), construction, security |
| `products/*-square.jpg` (4) | manufacturer | Home Shop | Anti-Jammer Tracker, Hybrid Pro Max Tracker, Hybrid ProMax Car Alarm, Inrico S-200. Kelvin: real packaging |
| `blog/*-wide.jpg` (3) | AI-generated | Home Resources | Fuel siphoning (garbled bumper text cropped out), container e-seal, PoC radio |
| `public/certificates/kebs-permit-terms.jpg` | scan crop | `/about/certifications` | Sprint 11 crop; the 2× loupe since 12m |

**Sprint 12o (4 Oct 2026):** all **18 products** now have a photo (`products/*-square.jpg`, on the
product page with the 2x loupe and in the catalogue rows). Two solution bands
(`solutions/{vehicle-tracking,radio-communication}-{wide,portrait}.jpg`). The radio band's laptop
screen is blurred, because it showed a fleet map that could read as the Nebsam platform. The
**Hybrid Pro Plus Car Alarm** uses the box labelled "Hybrid Pro Car Alarm System", mapped by
elimination and by its icons (V93).

**Sprint 12p (5 Oct 2026):** all **13 industries** have a 4:5 and a 3:2 crop (the band on each
industry page and the thumbnail on /industries); the car-hire scene's mock "Fleet Online / Geofence"
panel is cut away. **7 article covers**, each also cut to its 40:21 share image in
`public/og/articles/`. Anti-jamming: the laptop's mock app is blurred. Geofencing: the dashboard,
the phone and the realistic plates are cut away. Immobilisation: the phone is cut away and the
panel blurred. Telematics: the unused coastal-highway hero replaces the watermarked cover. The
**site share image** is `public/og/site.jpg`, the hero with the logo plaque (V45). **About**: the
Nairobi reception interior; the half with a visible face is not used.

**Held, unused:** the second NGO scene, the second security scene, hero option 1, and the Nairobi
exterior composite.

**Sprint 12q (5 Oct 2026), the seven left out in 12n:** Kelvin, "reuse the seven solutions photos
that we dropped". **Five reused, each cut so it complies** (brief 3.6, PART 18):
- **Fuel monitoring and vehicle security:** cropped just clear of the "nebsam Digital Solutions"
  lettering on the AI technicians' shirts. On fuel, the tracker's "FMB" label is blurred too.
- **Key programming:** without the blank fade made for text.
- **Speed governors:** the traffic officer and the government sign are cut away. The plate
  (KDG 742X) and a "Speed governor certified" sticker are blurred. The "Mombasa Express" livery is
  repainted out of the bonnet with the pipeline's new `fill`.
- **AI video telematics:** the truck half only, without the control room or the icon arc.

**Still not used:** recovery (a Kenya Police Service yard and crest, an officer, a "Recovery team"
jacket) and cargo (customs officers and gate, a UASC container, a mock status panel). In both the
problem is the scene, not a corner of it (V90). Also the supplied telematics cover (Gemini
watermark, invented livery, control room).

**Sprint 16 (6 Oct 2026): the homepage "Find your setup" chooser reuses four photos already in
use**, as 88px thumbnails after load with empty alt (the link text names each choice): the vehicle
security and speed governor solution bands, the AI video telematics band for trucks, and the
cross-border transport industry crop for cargo. No new file.

**Sprint 17 (15 Dec 2026): the `/eseals` hero reuses the cross-border transport photo** (both
crops, Kelvin's choice), through its own module `lib/media/eseals.ts`, not the industries
registry. It follows the Home hero's composition: under the text below lg, behind a solid navy
scrim from lg. The e-seal blog cover was turned down for it because its AI-drawn seal would read as
Nebsam's own eSeal while no seal photo exists (V106); the cargo source above stays unused. No new
file.

**Still to come from Kelvin** (promised 4 Oct 2026 "tomorrow"): client logos (with V12 permission),
all six certificate scans, platform screenshots, and the recovery and cargo solution photos.

## Brand asset — analysed Sprint 0

`brand/logo/nebsam_transparent_logo.png` — 1254×1254, 625 KB. Decoded and pixel-sampled directly.

| Colour | Coverage | Role |
|---|---|---|
| `#85A4D2` | **33%** of opaque pixels | the rounded-rectangle **plaque background** |
| `#020189` | 71,574 px | the **NEBSAM** wordmark |
| `#D08833` (approx.) | 5,244 px | the **satellite signal arcs** — the only warm accent in the mark |
| `#FFFFFF` | — | the "Digital Solutions (K) Ltd" lockup |

**Despite the filename, this is not a free-standing transparent mark.** Only the corners are
transparent; the plaque fill is part of the artwork. Placed on a dark navy header it renders a pale
blue rectangle, which constrains the header design until variants exist.

**Needed — register V37:** an SVG master, plus horizontal, stacked, mono-white, mono-dark and a
favicon source. Until then the logo can only be placed on light surfaces.

Derived token system and the full computed contrast table: `docs/DESIGN_SYSTEM.md`.

## Summary
> **SPRINT 14 (6 Oct 2026): `public/` now holds 22 files, 1.4 MB, every one of them in use**
> (fonts, share images, logos, the favicon and the KEBS crop). The other 107, about 22 MB, moved to
> `source-assets/legacy-public/` with their paths kept: in git, never served. The audit read every
> file against the code and the database; see `source-assets/README.md`. The Sprint 0 summary and
> inventory below describe `public/` as it was then, and the paths in them now live under
> `source-assets/legacy-public/`.

- **Existing (Sprint 0):** 120 files, **26.9 MB** in `public/`
- **Verdict:** a meaningful amount of usable real photography already exists — certificates, six
  client logos, product shots, premises shots. **Inventory this before commissioning a photographer.**
- **Every single file needs optimisation.** Nothing here is web-ready at current sizes.

## Priority actions
1. **Convert everything to AVIF/WebP** and resize to actual display dimensions. Several files are
   1.4–1.9 MB. On Kenyan mobile data a single 1.9 MB hero image blows the entire 1.5 MB homepage
   budget (brief PART 14) by itself.
2. **Rename `public/images/tracking-hero-bg (2).jpg`** — the space and parenthesis will break shell
   operations and Next.js image paths. → `tracking-hero-bg-alt.jpg`
3. **Resolve duplicates:** `africa-map.svg` / `africa-mappp.svg`; `logo192.jpg` / `logo192.png`;
   `showroom.jpeg` exists in both `public/images/` and `src/images/`.
4. **`public/images/about-team.jpg` is 3600×2400** — far larger than any display use. Resize.

## PRIVACY SWEEP — REQUIRES YOUR DECISION

### Confirmed exposures (from source documents, not yet in the repo)
| Source | What is exposed | Recommendation |
|---|---|---|
| `Video_Telematics_Proposal_2025.pdf` — "Sample Footages" pages | Customer vehicle registrations **KCK 283C** and **KCK 289C**, fleet group name, device IDs, GPS coordinates, and **two clearly identifiable faces** in a vehicle cab | **Do not publish.** Blur plates and faces, or replace with consented footage, or exclude entirely. Blocked by V14. |
| `FUEL_MONITORING_SOLUTION_PROPOSAL.pdf` — dashboard screenshots | Interfaces branded to **third-party telematics platforms**, not Nebsam | **Not usable as "the Nebsam platform".** Blocked by V13. |

### Certificates in the repo — INSPECTION COMPLETE

All six scans have been opened, viewed and OCR-scanned. Full record:
`content-source/05-certifications/README.md` §4A.

**The headline finding was not a privacy one: three of the six certificates have already expired.**

> **SPRINT 11 — ALL SIX FILES HAVE MOVED OUT OF `public/`.**
> The paths in the table below are the ORIGINAL locations and are kept as the record of what was
> found. Every one of these files now lives in `source-assets/certificates/`, which is tracked in git
> and served by nothing. `public/certificates/` holds exactly one file:
> **`kebs-permit-terms.jpg`** (1231×1107, 92 KB), cropped from the permit — the contact block, QR
> code and signature are ABSENT FROM THE FILE rather than covered over, because a redaction box can
> be removed and a crop cannot. See `source-assets/README.md`.
>
> This also closes a hole the build-time check could never have caught: `check-retired-strings.mjs`
> reads rendered OUTPUT, so it is structurally incapable of seeing the unpublished phone number and
> administrative email baked into `kebs.jpg` as pixels. Moving the file is what removes them from the
> public web. **V32, V33 and V34 are closed.**

| File | Size | Unpublished contact details | Status at 18 Aug 2026 | Action |
|---|---|---|---|---|
| `public/certificates/kebs.jpg` | 725 KB | **PRESENT** — phone, admin email, postal address, physical address, **plus a handwritten MD signature and an unread QR code** | Valid to 26 Feb 2027 | **CROP** to the mark number, dates and rows 1–4. Drop the entire contact block and the signature |
| `public/certificates/cak.jpg` | 861 KB | none | **EXPIRED 30 Jun 2025** | **EXCLUDE** until renewed |
| `public/certificates/data-controller.jpg` | 1,389 KB | none | **EXPIRED 27 May 2026** | **EXCLUDE**, then **REPLACE** with the current certificate |
| `public/certificates/data-processor.jpg` | 1,390 KB | none | **EXPIRED 27 May 2026** | **EXCLUDE**, then **REPLACE** |
| `public/certificates/private-security-provider.jpg` | 1,115 KB | none | 5-year term to 2029, **annual renewal status unknown** | **CROP** to remove the named official and signature; publish only once renewal is confirmed |
| `public/certificates/installation.jpg` | 264 KB | none — every field is a blank dotted line | n/a | **REDACT** the technician name, resolve the third-party branding — or better, **REPLACE** |

**`installation.jpg` is cleared of the feared exposure.** This file was flagged above as possibly a
real certificate exposing a customer name, plate and phone number. **It is not.** Every field is
blank — vehicle registration, make, body type, chassis, IMEI, phone, issued-to, ID number, telephone
and both dates. No customer data.

It carries three lesser problems instead: the technician's first name **"DENNIS"** is printed on it
(**V32**); the header and stamp carry third-party **"GPS Vehicle tracker"** branding rather than
Nebsam's (**V33**); and it lists legacy device models that predate the confirmed product names. Its
serial format is `P051510924U/2007` and it states validity of one year — both relevant to **V04** and
to the verification threat model.

**A published signature image is a forgery risk in its own right** and should be weighed separately
from the contact-detail redaction (**V34**).

Brief 3.5 requires that the site never displays a lapsed permit. **Three already are.** Renewal is an
operations task that blocks the certifications page — **V27–V30**.

### Client logos in the repo
`armytex.png` · `buscar.jpg` · `ismax-security.png` · `kensalt.jpeg` · `muthukinjo.jpeg` ·
`ngongveg.png` — permission status tracked in `docs/CLIENT_PERMISSIONS.md` (V12). Note that four of
these six do **not** appear on the fuel proposal's client list; confirm those relationships.

Since Sprint 14 they sit in `source-assets/legacy-public/clients/`, out of `public/`, so none is
downloadable from the site (the inventory below still shows their old `public/` paths). Since
Sprint 16 the homepage shows a static logo row once a client has confirmed in writing, and nothing
before. The steps are in `docs/CLIENT_PERMISSIONS.md`, "How a logo goes live".

## What already exists and is reusable
**Products:** `2-wire-tracker` · `magnetic-tracker` · `obd-tracker` · `fingerprint-tracker` ·
`fuel-tracker` · `fuel-sensor` · `sr-100` through `sr-600` · `xlr-3000` · `car-alarm-main` ·
`shock-sensor` · `engine-immobilizer` · `front-camera` · `rear-camera` · `cabin-camera`
**Premises:** `showroom` · `reception` · `main-entrance` · `service-bay` · `office-hero`
**Platform:** `mobile-app` · `web-platform` (verify branding — V13)
**Concept:** `anti-hijack` · `theft-prevention` · `driver-safety` · `accident-prevention` ·
`fleet-optimization` · `compliance-management` · `smartphone-integration` · `kenya-map` ·
`fuel-monitoring-diagram` · `fuel-monitoring-benefits`
**Hero:** `hero-image.webp` · `tracking-hero-bg` · `car-alarms-hero` · `radio-hero-bg1` ·
`speed-governor-heroo` · `ects-hero1` · `site-og-image.png`

**ECTS set (added Sprint 0)** — roughly 20 images under `public/images/ects/`: `problem-1…4`,
`solution-1…4`, `products/product-1…8`, `usecases/usecase-1…4`, `models/model-a…c`, plus
`ects-hero1`, `ects-hero-bg` and `ects-og`. These support `/services/electronic-cargo-tracking-system`,
the live route that was missing from every URL inventory, and they carry over to
`/solutions/container-e-seal`, which receives its 301. Several exceed 300 KB and need conversion.

Match each against the shot list below before requesting anything new. Several existing product
images may not correspond to the **confirmed** product names — map `sr-100`…`sr-600` and
`xlr-1000`…`xlr-4000` to real product names or retire them. `[[NEEDS_VERIFICATION: which physical
device each existing product image shows]]`

**Missing file referenced by live code:** `public/images/logo.png` does not exist, but
`src/components/ServiceDetail.js` emits it as `Organization.logo` on every service page. Audit item
**E04**.

## SHOT LIST — still needed
| Page | Asset | Spec | Priority |
|---|---|---|---|
| Homepage hero | Cinematic fleet/vehicle photography, Kenyan road context | 2400×1350, landscape, room for text overlay left or lower-third | **HIGH** |
| Homepage platform section | Nebsam-branded platform screenshots: fleet map, vehicle list, alerts, reports | 1920 wide, no customer data | **HIGH** |
| ~~Coverage~~ | ~~Branch exteriors~~ **Supplied 4 Oct 2026**, all three in use (12n) | — | done |
| Trust band | Technicians at work — installation in progress, uniformed, real vehicle | 3–4 shots, 1600×1067 | **HIGH** |
| About / team | Team group shot + 4–6 individual portraits for leadership and blog authors | 1200×1200 portraits | MEDIUM |
| Products | One clean studio shot per confirmed product, consistent background and lighting | 1600×1600, square, transparent or neutral | **HIGH** — the merged product pages sell from these |
| Radios | 9 model shots (Inrico T-521, S-200, T-290, TM-7; Baofeng 888s, UV-5R, UV-9R+, UV-82; Kenwood TK-3000). The S-100 and DR10 are no longer sold (0048) | 1600×1600 | MEDIUM |
| School bus | RFID/biometric terminal at a bus entrance, alcohol sensor in cab, bus interior — **no identifiable children without written parental consent** | 1600×1067 | MEDIUM |
| Container e-seal | E-seal fitted to a container door, port or ICD context | 1600×1067 | MEDIUM |
| Speed governor | Unit installed, plus a PSV/matatu context shot | 1600×1067 | MEDIUM |
| Key programming | Diagnostic equipment connected to a vehicle | 1600×1067 | LOW |
| Certifications | Clean, redacted scans of all six certificates | 1500 wide, legible | **HIGH** |
| OG image | Branded social share image, per template | 1200×630 | MEDIUM |

## Full file inventory
Sprint 0, before the Sprint 14 move (note under Summary). TOTAL: 26.9 MB across 120 files

| File | Size | Dimensions | Flag |
|---|---|---|---|
| `public/about-us-image-1.jpg` | 1,914 KB | 1024x1024 | **OVERSIZE** · convert to AVIF/WebP |
| `public/about-us-image-2.jpg` | 1,545 KB | 1024x1024 | **OVERSIZE** · convert to AVIF/WebP |
| `public/about-us-image-3.jpg` | 1,469 KB | 1024x1024 | **OVERSIZE** · convert to AVIF/WebP |
| `public/certificates/data-processor.jpg` | 1,390 KB | 1275x1650 | **OVERSIZE** · convert to AVIF/WebP |
| `public/certificates/data-controller.jpg` | 1,389 KB | 1275x1650 | **OVERSIZE** · convert to AVIF/WebP |
| `public/certificates/private-security-provider.jpg` | 1,115 KB | 1500x1046 | **OVERSIZE** · convert to AVIF/WebP |
| `public/certificates/cak.jpg` | 861 KB | 1754x1240 | **OVERSIZE** · convert to AVIF/WebP |
| `public/images/about-team.jpg` | 801 KB | 3600x2400 | **OVERSIZE** · convert to AVIF/WebP |
| `public/sr-400.jpg` | 789 KB | 1600x1600 | **OVERSIZE** · convert to AVIF/WebP |
| `public/certificates/kebs.jpg` | 725 KB | 1240x1755 | **OVERSIZE** · convert to AVIF/WebP |
| `public/images/ects/products/product-2.jpg` | 704 KB | 1932x1092 | **OVERSIZE** · convert to AVIF/WebP |
| `public/africa-map.svg` | 674 KB | — | **OVERSIZE** |
| `public/sr-300.jpg` | 630 KB | 1600x1600 | **OVERSIZE** · convert to AVIF/WebP |
| `public/images/ects/products/product-1.jpg` | 538 KB | 788x631 | **OVERSIZE** · convert to AVIF/WebP |
| `public/images/ects/usecases/usecase-2.jpg` | 474 KB | 1200x1200 | convert to AVIF/WebP |
| `public/2-wire-tracker.jpg` | 426 KB | 850x998 | convert to AVIF/WebP |
| `public/images/ects/products/product-4.jpg` | 381 KB | 1568x689 | convert to AVIF/WebP |
| `public/clients/ismax-security.png` | 372 KB | 832x728 | convert to AVIF/WebP |
| `public/images/ects/usecases/usecase-3.jpg` | 345 KB | 1200x1200 | convert to AVIF/WebP |
| `public/images/ects/usecases/usecase-1.jpg` | 337 KB | 1200x1200 | convert to AVIF/WebP |
| `public/hero-image.webp` | 333 KB | 1792x1024 | — |
| `public/images/ects/problem-4.jpg` | 315 KB | 1384x1040 | convert to AVIF/WebP |
| `public/images/ects/problem-2.jpg` | 300 KB | 1384x1040 | convert to AVIF/WebP |
| `public/images/speed-governor-main.jpg` | 284 KB | 2048x2048 | convert to AVIF/WebP |
| `public/images/ects/problem-1.jpg` | 274 KB | 1384x1040 | convert to AVIF/WebP |
| `public/images/ects/usecases/usecase-4.jpg` | 273 KB | 1200x1200 | convert to AVIF/WebP |
| `public/certificates/installation.jpg` | 264 KB | 2000x1414 | convert to AVIF/WebP |
| `public/images/ects/solution-2.jpg` | 248 KB | 1696x848 | — |
| `public/images/ects-hero1.jpg` | 242 KB | 1600x896 | — |
| `public/images/ects-hero-bg.jpg` | 233 KB | 1600x896 | — |
| `public/images/ects-og.jpg` | 232 KB | 1600x896 | — |
| `public/images/ects/solution-1.jpg` | 230 KB | 1696x848 | — |
| `public/anti-hijack.jpg` | 225 KB | 1400x1400 | — |
| `public/xlr-4000.jpg` | 221 KB | 1000x1000 | — |
| `public/tracking-hero-bg (2).jpg` | 215 KB | 1472x832 | **BAD FILENAME** |
| `public/images/ects/solution-4.jpg` | 205 KB | 1696x848 | — |
| `public/fuel-monitoring-benefits.jpg` | 188 KB | 1200x627 | — |
| `public/favicon.ico` | 187 KB | 16x1624x2432x3248x4864x6472x7296x96128x128256x256 | — |
| `public/images/organogram.jpg` | 187 KB | 1755x1241 | — |
| `public/video-telematics-features.jpg` | 186 KB | 1920x1080 | — |
| `public/images/tracking-hero-bg.jpg` | 185 KB | 1472x832 | — |
| `public/images/car-tracking-hero1.jpg` | 180 KB | 1472x832 | — |
| `public/engine-immobilizer.jpg` | 176 KB | 626x417 | — |
| `public/images/fuel-hero-bg.jpg` | 172 KB | 1600x896 | — |
| `public/images/video-telematics-hero.jpg` | 172 KB | 1472x832 | — |
| `public/images/ects/solution-3.jpg` | 169 KB | 1696x848 | — |
| `public/xlr-2000.jpg` | 162 KB | 1000x1000 | — |
| `public/images/speed-governor-heroo.jpg` | 160 KB | 1472x832 | — |
| `public/magnetic-tracker.jpg` | 157 KB | 1024x1024 | — |
| `public/images/speed-governor-hero.jpg` | 151 KB | 1472x832 | — |
| `public/images/fuel-hero-bg1.jpg` | 146 KB | 1472x832 | — |
| `public/africa-mappp.svg` | 143 KB | — | — |
| `public/images/video-telematics-hero1.jpg` | 141 KB | 1472x832 | — |
| `public/images/radio-hero-bg1.jpg` | 139 KB | 1472x832 | — |
| `public/images/ects/models/model-c.jpg` | 139 KB | 800x800 | — |
| `public/obd-tracker.jpg` | 135 KB | 500x500 | — |
| `public/images/speed-governor-hero1.jpg` | 133 KB | 1472x832 | — |
| `public/theft-prevention.jpeg` | 133 KB | 1440x810 | — |
| `public/images/main-entrance.jpeg` | 132 KB | 1280x720 | — |
| `public/images/showroom.jpeg` | 127 KB | 1280x720 | — |
| `public/images/radio-hero-bg.jpg` | 122 KB | 1472x832 | — |
| `public/images/reception.jpeg` | 119 KB | 1280x720 | — |
| `public/images/customer-parking.jpeg` | 119 KB | 1280x720 | — |
| `public/images/service-bay.jpeg` | 112 KB | 1280x720 | — |
| `public/images/customer-care.jpeg` | 109 KB | 1280x720 | — |
| `public/images/car-alarms-hero.jpg` | 107 KB | 1472x832 | — |
| `public/shock-sensor.jpg` | 100 KB | 1080x1080 | — |
| `public/images/fuellll-hero-bg.jpg` | 99 KB | 1472x832 | — |
| `public/xlr-1000.jpg` | 97 KB | 1000x1000 | — |
| `public/images/contact-hero-bg.jpg` | 95 KB | 1472x832 | — |
| `public/images/new-product-banner.png` | 87 KB | 350x250 | — |
| `public/images/car-alarms-hero1.jpg` | 73 KB | 1472x832 | — |
| `public/mobile-app.jpg` | 71 KB | 1080x1080 | — |
| `public/sr-500.jpg` | 71 KB | 720x720 | — |
| `public/images.jpg` | 71 KB | 750x528 | — |
| `public/engine-immobilizer-1.jpg` | 66 KB | 1080x1080 | — |
| `public/images/ects/products/product-6.jpg` | 64 KB | 400x300 | — |
| `public/compliance-management.webp` | 63 KB | 1365x905 | — |
| `public/kenya-map.jpg` | 60 KB | 540x360 | — |
| `public/fingerprint-tracker.jpg` | 60 KB | 960x1280 | — |
| `public/images/ects/products/product-7.jpg` | 60 KB | 550x418 | — |
| `public/web-platform.jpg` | 58 KB | 1080x1080 | — |
| `public/images/ects/models/model-a.jpg` | 54 KB | 724x730 | — |
| `public/images/ects/models/model-b.jpg` | 52 KB | 800x800 | — |
| `public/fuel-tracker.jpg` | 52 KB | 1500x1500 | — |
| `public/two-way-communication.jpg` | 50 KB | 1080x1080 | — |
| `public/images/ects/products/product-3.jpg` | 47 KB | 758x512 | — |
| `public/images/ects/products/product-5.jpg` | 46 KB | 685x604 | — |
| `public/fleet-optimization.jpg` | 45 KB | 500x500 | — |
| `public/accident-prevention.jpg` | 44 KB | 500x500 | — |
| `public/images/ects/problem-3.jpg` | 39 KB | 557x679 | — |
| `public/video-evidence.webp` | 35 KB | 500x500 | — |
| `public/sr-600.jpg` | 32 KB | 800x800 | — |
| `public/fuel-sensor.jpg` | 32 KB | 618x346 | — |
| `public/car-alarm-main.jpg` | 31 KB | 376x246 | — |
| `public/driver-safety.jpg` | 30 KB | 500x500 | — |
| `public/shock-sensor-2.jpg` | 28 KB | 612x408 | — |
| `public/cabin-camera.jpg` | 25 KB | 500x500 | — |
| `public/front-camera.jpg` | 25 KB | 500x500 | — |
| `public/clients/buscar.jpg` | 25 KB | 640x480 | — |
| `public/rear-camera.jpg` | 21 KB | 500x500 | — |
| `public/video-telematics-main.webp` | 19 KB | 800x600 | — |
| `public/clients/armytex.png` | 14 KB | 209x241 | — |
| `public/images/ects/products/product-8.jpg` | 11 KB | 350x350 | — |
| `public/smartphone-integration.jpg` | 10 KB | 300x145 | — |
| `public/xlr-3000.jpg` | 9 KB | 225x225 | — |
| `public/clients/kensalt.jpeg` | 8 KB | 210x240 | — |
| `public/logo192.png` | 7 KB | 225x225 | — |
| `public/logo512.png` | 7 KB | 225x225 | — |
| `public/images/site-og-image.png` | 7 KB | 225x225 | — |
| `public/fuel-monitoring-diagram.jpg` | 6 KB | 263x191 | — |
| `public/logo192.jpg` | 6 KB | 225x225 | — |
| `public/sr-100.jpg` | 6 KB | 225x225 | — |
| `public/clients/muthukinjo.jpeg` | 6 KB | 225x225 | — |
| `public/clients/ngongveg.png` | 4 KB | 225x225 | — |
| `public/sr-200.jpg` | 2 KB | 225x225 | — |
| ~~`public/index.html`~~ | — | — | Deleted 29 Sep 2026 (V83): the CRA shell, served at `/index.html` |
| `public/sitemap.xml` | 2 KB | — | — |
| ~~`public/manifest.json`~~ | — | — | Deleted 29 Sep 2026 (V83): the CRA manifest, referenced by nothing |
| `public/robots.txt` | 0 KB | — | — |
