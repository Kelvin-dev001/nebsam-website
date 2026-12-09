import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/company';
import { ROUTES } from '@/lib/constants';
import { getBlogPosts, getIndustries, getProducts, getSolutions } from '@/lib/content';

/**
 * Generated sitemap. The old site's was hand-maintained and was proven
 * incomplete in Sprint 0 — it omitted a live route with its own canonical and
 * schema. Generating it from the route table removes that failure mode.
 *
 * EXCLUDED, deliberately:
 *  - /admin/*, /cart, /orders/[n] — noindex
 *  - the two DEFERRED solution slugs. A reserved slug that 404s is honest; a
 *    sitemap entry pointing at a 404 is a crawl error we would be authoring
 *    ourselves.
 *  - any solution that is not PUBLISHED. Solutions are read from the published
 *    view rather than from the static LAUNCH_SOLUTIONS list, because the static
 *    list contains all ten and one of them is a draft. Mapping it listed
 *    /solutions/school-bus-management in the sitemap while the route returned
 *    404 — the exact self-authored crawl error this comment warns about, and it
 *    also advertised the existence of an unpublished page about children's
 *    data. Reading the view cannot make that mistake: school bus appears the
 *    day it is published and not before.
 *
 * Product and blog entries arrive with the content layer in Sprint 3+; the
 * category and index routes are listed now because they are real routes.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  /**
   * ONLY ROUTES THAT EXIST TODAY.
   *
   * This list previously named every route the site will eventually have, and
   * 19 of them returned 404 — industries, platform, resources, about, support,
   * contact and legal are all built by later sprints. A sitemap is a set of
   * assertions that these URLs are real and worth crawling, so listing an
   * unbuilt page is not optimism, it is 19 crawl errors we authored ourselves.
   * Production is still pinned to `main`, so nothing has crawled it yet; this
   * had to be fixed well before Sprint 15 regardless.
   *
   * ADD A ROUTE HERE IN THE SPRINT THAT BUILDS IT — the entry is part of
   * shipping the page, not a separate task. Still pending, with what blocks
   * each: platform (V13) · team, partners (both need content-source/03-company,
   * which is empty) · privacy, terms, cookies.
   *
   * Sprint 10 added resources, downloads and faqs, and published blog posts.
   * Sprint 11 adds about, certifications, coverage, support, book-installation,
   * suggestions, contact and quote.
   */
  const staticRoutes: {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  }[] = [
    { path: ROUTES.home, priority: 1.0, changeFrequency: 'weekly' },
    { path: ROUTES.solutions, priority: 0.9, changeFrequency: 'monthly' },
    // Sprint 17. A service page at the level of a solution, so the same weight.
    { path: ROUTES.eseals, priority: 0.9, changeFrequency: 'monthly' },
    { path: ROUTES.products, priority: 0.9, changeFrequency: 'weekly' },
    { path: ROUTES.industries, priority: 0.7, changeFrequency: 'monthly' },
    { path: ROUTES.resources, priority: 0.6, changeFrequency: 'monthly' },
    { path: ROUTES.blog, priority: 0.7, changeFrequency: 'weekly' },
    { path: ROUTES.faqs, priority: 0.7, changeFrequency: 'monthly' },
    /**
     * `/resources/downloads` is listed even though it currently publishes
     * nothing. It differs from the unbuilt routes this comment warns about: it
     * is a real route returning 200 with a real answer for the query it serves
     * ("does Nebsam have a brochure I can download"). An empty section is not a
     * crawl error; a 404 is.
     */
    { path: ROUTES.downloads, priority: 0.5, changeFrequency: 'monthly' },

    // Sprint 11. Contact and quote sit above the hubs: one carries the NAP that
    // local search and entity resolution key on, the other is the primary
    // conversion route for anything the shop cannot price.
    { path: ROUTES.about, priority: 0.7, changeFrequency: 'monthly' },
    { path: ROUTES.certifications, priority: 0.7, changeFrequency: 'monthly' },
    { path: ROUTES.coverage, priority: 0.7, changeFrequency: 'monthly' },
    { path: ROUTES.contact, priority: 0.8, changeFrequency: 'monthly' },
    { path: ROUTES.quote, priority: 0.8, changeFrequency: 'monthly' },
    { path: ROUTES.support, priority: 0.6, changeFrequency: 'monthly' },
    { path: ROUTES.bookInstallation, priority: 0.6, changeFrequency: 'monthly' },
    { path: ROUTES.suggestions, priority: 0.4, changeFrequency: 'yearly' },

    /**
     * The legal pages, listed deliberately rather than left out.
     *
     * Two of the three currently carry a visible "not yet through legal review"
     * banner, and the instinct is to withhold them from search until that is
     * gone. That instinct is wrong for these three specifically: a privacy
     * notice and a cookie notice are documents people go looking for — often
     * BY searching — and a site that hides them ranks its own embarrassment
     * above the reader's need.
     *
     * The banner is a pre-launch state, not a permanent one. Sprint 15's gate
     * forbids launching with an unresolved [[NEEDS_VERIFICATION]] on any public
     * page, so by cutover the review has happened or the pages do not ship.
     * Listing them now means the sitemap describes the site as it will be
     * rather than needing a change nobody remembers to make.
     *
     * Low priority: they are important to have and not what the site wants to
     * rank for.
     */
    { path: ROUTES.privacy, priority: 0.3, changeFrequency: 'yearly' },
    { path: ROUTES.terms, priority: 0.3, changeFrequency: 'yearly' },
    { path: ROUTES.cookies, priority: 0.3, changeFrequency: 'yearly' },
  ];

  const { data: solutions } = await getSolutions();
  const solutionRoutes = solutions.flatMap((s) =>
    s.slug
      ? [{ path: ROUTES.solution(s.slug), priority: 0.9, changeFrequency: 'monthly' as const }]
      : [],
  );

  /**
   * PUBLISHED PRODUCTS, read from the view for the same reason solutions are:
   * four products are held as drafts pending open audit items A01-A07, and a
   * static list would have to remember that.
   */
  const { data: products } = await getProducts();
  const productRoutes = products.flatMap((p) =>
    p.slug
      ? [{ path: ROUTES.product(p.slug), priority: 0.8, changeFrequency: 'weekly' as const }]
      : [],
  );

  /**
   * CATEGORY ROUTES ARE NOT LISTED. They were added here in Sprint 2 in
   * anticipation of pages that do not exist yet — /products/category/* returns
   * 404 for all five, so the sitemap was advertising five crawl errors of its
   * own making. That is the same mistake the school bus solution caused in
   * Sprint 5, and the same rule applies: a sitemap entry pointing at a 404 is a
   * crawl error we would be authoring ourselves. Restore them in Sprint 7, when
   * the routes exist.
   */

  /**
   * PUBLISHED BLOG POSTS, from the view for the same reason as everything else
   * here: `public_blog_posts` already filters to published with a
   * `published_at` that is not in the future, so a scheduled post cannot reach
   * the sitemap before it reaches the site.
   */
  const { data: posts } = await getBlogPosts();
  const postRoutes = posts.flatMap((p) =>
    p.slug
      ? [{ path: ROUTES.blogPost(p.slug), priority: 0.6, changeFrequency: 'monthly' as const }]
      : [],
  );

  const { data: industries } = await getIndustries();
  const industryRoutes = industries.flatMap((i) =>
    i.slug
      ? [{ path: ROUTES.industry(i.slug), priority: 0.7, changeFrequency: 'monthly' as const }]
      : [],
  );

  return [
    ...staticRoutes,
    ...solutionRoutes,
    ...productRoutes,
    ...industryRoutes,
    ...postRoutes,
  ].map((route) => ({
    url: `${SITE_URL}${route.path === '/' ? '' : route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
