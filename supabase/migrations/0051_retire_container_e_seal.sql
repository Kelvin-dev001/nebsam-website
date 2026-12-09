-- 0051  Retire the container-e-seal solution in favour of /eseals.
--
-- Kelvin, 9 December 2026 (Sprint 17). /solutions/container-e-seal was titled
-- "Electronic Cargo Tracking System (ECTS)" (0013, 0050) but described a
-- commercial e-lock with remote unlock and an event camera. ECTS now means the
-- KRA customs eSeal service under the Multi-Vendor User-Owned eSeals
-- Framework, which the new static page /eseals covers. Two pages answering to
-- ECTS would compete in search and contradict each other, so the solution goes.
--
-- SET TO DRAFT, NOT DELETED, unlike 0048. Nothing here is a product Nebsam has
-- stopped selling: the copy is a description that may be reworked, and a
-- draft keeps it (and its FAQs) recoverable from the admin. The publication
-- gate in public_solutions (0009) does the rest: a draft solution drops out of
-- the solutions index, the sitemap, every industry page (public_solution_
-- industries joins on status = 'published') and its own route.
--
-- ITS FAQS ARE SET TO DRAFT TOO. public_faqs filters on the FAQ's own status
-- only, not its parent's, so a published FAQ of a draft solution would still
-- be readable through the view.
--
-- THE URL IS NOT LOST. next.config.mjs 301s /solutions/container-e-seal and
-- the old site's /services/electronic-cargo-tracking-system to /eseals, and
-- lib/content filters RETIRED_SOLUTION_SLUGS in code, so the retirement holds
-- whether or not this has run.
--
-- APPLY IT WITH THE DEPLOY, NOT BEFORE. Applied ahead of the deploy, the live
-- site would 404 /solutions/container-e-seal on its next revalidation with no
-- redirect in place yet.
begin;

update faqs
set status = 'draft'
where scope = 'solution'
  and scope_id = (select id from solutions where slug = 'container-e-seal');

update solutions
set status = 'draft'
where slug = 'container-e-seal';

commit;
