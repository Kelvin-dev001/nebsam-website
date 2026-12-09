/**
 * No magic strings. Routes, analytics event names, statuses and VAT live here
 * (brief PART 7.2), so a rename is one edit and a typo is a type error.
 */

/** Canonical routes. Slugs are permanent — a change costs a 301. */
export const ROUTES = {
  home: '/',
  solutions: '/solutions',
  solution: (slug: string) => `/solutions/${slug}`,
  products: '/products',
  productCategory: (slug: string) => `/products/category/${slug}`,
  product: (slug: string) => `/products/${slug}`,
  cart: '/cart',
  order: (orderNumber: string) => `/orders/${orderNumber}`,
  industries: '/industries',
  industry: (slug: string) => `/industries/${slug}`,
  platform: '/platform',
  resources: '/resources',
  blog: '/resources/blog',
  blogCategory: (slug: string) => `/resources/blog/category/${slug}`,
  blogPost: (slug: string) => `/resources/blog/${slug}`,
  downloads: '/resources/downloads',
  faqs: '/resources/faqs',
  about: '/about',
  team: '/about/team',
  certifications: '/about/certifications',
  coverage: '/about/coverage',
  partners: '/about/partners',
  support: '/support',
  suggestions: '/support/suggestions',
  bookInstallation: '/support/book-installation',
  contact: '/contact',
  quote: '/quote',
  /** KRA customs eSeals (RECTS / ECTS). Sprint 17; the brief fixes this URL. */
  eseals: '/eseals',
  privacy: '/legal/privacy-policy',
  terms: '/legal/terms',
  cookies: '/legal/cookies',
  /**
   * DEVELOPMENT ONLY. The Sprint 12b motion playground: noindex, absent from
   * the sitemap and llms.txt, and a 404 in production unless
   * MOTION_PLAYGROUND=1. Never link to it from a public page.
   */
  devMotion: '/dev/motion',
} as const;

/**
 * The ten solutions shipping at launch.
 *
 * fleet-management and asset-tracking are DEFERRED past launch for want of
 * source material (Sprint 0, client decision). Their slugs are reserved, not
 * minted — a reserved slug that 404s is honest; a stub page that ranks for an
 * intent it cannot satisfy is worse than nothing. They are therefore absent
 * from navigation and from the sitemap.
 */
export const LAUNCH_SOLUTIONS = [
  { slug: 'vehicle-tracking', name: 'Vehicle Tracking' },
  { slug: 'vehicle-security', name: 'Vehicle Security & Anti-Theft' },
  { slug: 'vehicle-recovery', name: 'Vehicle Recovery' },
  { slug: 'fuel-monitoring', name: 'Fuel Monitoring' },
  { slug: 'ai-video-telematics', name: 'AI Video Telematics & Driver Safety' },
  { slug: 'school-bus-management', name: 'School Bus Management' },
  { slug: 'speed-governors', name: 'Speed Limiters (NTSA Compliance)' },
  { slug: 'container-e-seal', name: 'Cargo & Container Security' },
  { slug: 'radio-communication', name: 'Radio Communication (PTT / PoC)' },
  { slug: 'vehicle-key-programming', name: 'Vehicle Key Programming & Diagnostics' },
] as const;

/** Reserved but NOT built and NOT in the sitemap. See ADR-0002 and SPRINT_PLAN. */
export const DEFERRED_SOLUTION_SLUGS = ['fleet-management', 'asset-tracking'] as const;

/**
 * Seeded but held as a DRAFT, so its route is a 404. school-bus-management
 * waits on V19 and a legal review (it describes children's data, CLAUDE.md
 * §10). Remove it from here in the same change that publishes it.
 */
export const DRAFT_SOLUTION_SLUGS: readonly string[] = ['school-bus-management'];

/**
 * RETIRED, and 301'd to a replacement (next.config.mjs). Sprint 17, Kelvin's
 * decision of 9 Dec 2026: `container-e-seal` was titled "Electronic Cargo
 * Tracking System (ECTS)" but described a commercial e-lock, while ECTS now
 * means the KRA customs eSeal service on /eseals. Two pages answering to ECTS
 * would compete with each other and contradict each other.
 *
 * Filtered out in code (here and in lib/content) as well as unpublished by
 * migration 0051, so the retirement lands with the deploy whenever the
 * migration is applied. Never remove a slug from here while it still redirects.
 */
export const RETIRED_SOLUTION_SLUGS: readonly string[] = ['container-e-seal'];

/**
 * Blog posts unpublished in code, so the change holds at the deploy whatever the
 * database says (migration 0052 sets the row to draft). Kelvin, 9 Dec 2026:
 * 'what-is-a-container-e-seal' described the retired e-lock product, not the KRA
 * customs eSeal; its URL 301s to /eseals in next.config.mjs.
 */
export const RETIRED_BLOG_SLUGS: readonly string[] = ['what-is-a-container-e-seal'];

/**
 * The solutions a link may point at: every launch solution except drafts.
 * Navigation, the footer, the 404 page and llms.txt all read this, not
 * LAUNCH_SOLUTIONS — until Sprint 12b they linked to the draft, a 404, on every
 * page and in the file LLM assistants read. (The sitemap reads the published
 * view instead, for the same reason.)
 */
export const LINKED_SOLUTIONS = LAUNCH_SOLUTIONS.filter(
  (s) => !DRAFT_SOLUTION_SLUGS.includes(s.slug) && !RETIRED_SOLUTION_SLUGS.includes(s.slug),
);

export const PRODUCT_CATEGORIES = [
  { slug: 'gps-trackers', name: 'GPS Trackers' },
  { slug: 'car-alarms', name: 'Car Alarms' },
  { slug: 'dashcams-video', name: 'Dashcams & Video Telematics' },
  { slug: 'radios', name: 'Radios' },
  { slug: 'systems', name: 'Systems' },
] as const;

/**
 * Analytics events. No PII in any payload, ever.
 */
export const EVENTS = {
  whatsappClick: 'whatsapp_click',
  phoneClick: 'phone_click',
  quoteSubmitted: 'quote_submitted',
  installationBookingSubmitted: 'installation_booking_submitted',
  demoRequested: 'demo_requested',
  contactSubmitted: 'contact_submitted',
  suggestionSubmitted: 'suggestion_submitted',
  downloadStarted: 'download_started',
  viewItem: 'view_item',
  addToCart: 'add_to_cart',
  beginCheckout: 'begin_checkout',
  whatsappOrderSubmitted: 'whatsapp_order_submitted',
  blogReadComplete: 'blog_read_complete',
} as const;

export type EventName = (typeof EVENTS)[keyof typeof EVENTS];

export const ORDER_STATUSES = [
  'new',
  'contacted',
  'confirmed',
  'installed',
  'closed',
  'cancelled',
] as const;

export const CONTENT_STATUSES = ['draft', 'in_review', 'published'] as const;

/**
 * The enquiry inbox pipeline.
 *
 * `submissions.status` is a plain `text` column with a default of `'new'`, so
 * these are the only values the application writes and the server action is
 * what enforces that. A constrained enum would be better and is a data-model
 * change; the column already exists and constraining it now would be a
 * migration for a rule the one write path already keeps.
 *
 * FOUR states, not seven. Each one answers a different question a salesperson
 * actually asks — has anyone seen this, is someone on it, is it done, was it
 * junk — and a pipeline with more stages than questions is a pipeline people
 * leave everything in `new`.
 *
 * `spam` is a status rather than a delete, because a deleted row cannot be
 * counted and the honeypot's effectiveness is worth knowing.
 */
export const SUBMISSION_STATUSES = ['new', 'in_progress', 'answered', 'spam'] as const;
export type SubmissionStatus = (typeof SUBMISSION_STATUSES)[number];

/**
 * The solution an article sends the reader to next, keyed by article slug.
 *
 * docs/SEO_LLM_STRATEGY.md §3 requires every article to link to at least one
 * solution — "a page with no inbound internal link does not exist", and an
 * article that links nowhere is a dead end for a reader who has just understood
 * the term and wants the thing.
 *
 * ── Why this is a constant and not a column ─────────────────────────────────
 * A `related_solution_id` on `blog_posts` would be the better long-term answer
 * and is the obvious thing to reach for. It is a data-model change, and
 * CLAUDE.md §3.5 requires those to be proposed and approved in writing before
 * they are made — so Sprint 10 does not make it. Recorded in the sprint report
 * as a proposal for the Sprint 11 CMS work instead.
 *
 * ── Why article bodies carry no links ───────────────────────────────────────
 * The article template renders `body` as plain paragraphs, so an inline link
 * cannot be authored there anyway. Rendering the relationship from here means a
 * solution that is later unpublished or renamed cannot leave a dead link inside
 * prose that nobody re-reads: the page checks the mapped slug against the
 * PUBLISHED solutions and renders nothing if it is absent.
 *
 * An unmapped article is fine — it simply shows no related link. It is not an
 * error, and it must never be a broken one.
 */
export const ARTICLE_SOLUTION: Readonly<Record<string, string>> = {
  'what-is-telematics': 'vehicle-tracking',
  'what-is-geofencing': 'vehicle-tracking',
  'what-is-vehicle-immobilisation': 'vehicle-security',
  'what-is-an-anti-jamming-tracker': 'vehicle-security',
  'how-fuel-siphoning-is-detected': 'fuel-monitoring',
  'what-is-a-poc-radio': 'radio-communication',
  // 'what-is-a-container-e-seal' pointed at container-e-seal, retired in
  // Sprint 17 (RETIRED_SOLUTION_SLUGS). Unmapped until the article is reviewed
  // against /eseals (register V109).
};

/**
 * VAT.
 *
 * All stored prices are VAT-EXCLUSIVE (brief PART 1.5 #10) and every displayed
 * price carries a visible "excl. VAT" label. Keeping the rate as one constant
 * means a VAT-inclusive display toggle can be added later without touching data.
 *
 * [[NEEDS_VERIFICATION: confirm the current VAT rate before launch]] — V06
 */
export const VAT_RATE = Number(process.env.NEXT_PUBLIC_VAT_RATE ?? 0.16);
export const VAT_LABEL = 'excl. VAT';

/** Consent cookie for the analytics gate. GA4 never fires before this is granted. */
export const CONSENT_COOKIE = 'nebsam_consent';
export const CONSENT_VERSION = 1;
