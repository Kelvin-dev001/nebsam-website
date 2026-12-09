-- 0052  Unpublish the article "what-is-a-container-e-seal".
--
-- Kelvin, 9 December 2026 (Sprint 17, register V109). The article (0035, 0036)
-- describes a commercial e-lock with remote unlock and a camera: the product of
-- the container-e-seal solution that 0051 retires. It is not the KRA customs
-- eSeal that /eseals covers, so it goes with the solution.
--
-- SET TO DRAFT, NOT DELETED, as in 0051: the copy stays recoverable from the
-- admin if it is ever rewritten around the KRA eSeal. public_blog_posts shows
-- published rows only, so a draft drops out of the blog, its category page, the
-- home page's latest articles, the sitemap and its own route.
--
-- THE URL IS NOT LOST. next.config.mjs 301s
-- /resources/blog/what-is-a-container-e-seal to /eseals, and lib/content
-- filters RETIRED_BLOG_SLUGS in code, so the change holds whether or not this
-- has run.
--
-- APPLY IT WITH THE DEPLOY, NOT BEFORE, for the same reason as 0051: run ahead
-- of it, the live site would 404 the article with no redirect in place yet.
begin;

update blog_posts
set status = 'draft'
where slug = 'what-is-a-container-e-seal';

commit;
