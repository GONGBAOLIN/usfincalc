# Technical SEO and mobile review

Reviewed static files on codex/seo against 70c2414. The 43 URLs in sitemap.xml match the 43 public HTML pages excluding the noindex 404. Each has the expected HTTPS canonical and viewport tag. Each route appears in the internal anchor inventory. The only additional root-relative anchor destination was the existing robots.txt. The general robots group permits public pages and references the sitemap. No sitemap or robots change was warranted.

Added the missing explicit 301 mapping from /clusters.html to /clusters in _redirects to match the other pages. Confirmed a source entry for every public HTML file. This is a configuration check. Actual host responses and search engine indexing remain unverified.

In Chrome using Python Playwright with local files mapped to HTTP requests and external traffic blocked, compared document scroll width with viewport width on all 43 pages at 320 and 390 CSS pixels. Wide tables caused overflow on multiple calculators and the 529 growth guide at 320 pixels, and on life insurance at 390. Updated assets/css/base.css to reduce horizontal cell padding and keep scrolling inside tables through 480 pixels. Rerunning both widths found zero pages with document overflow. git diff --check passed.

Before release, repeat checks with integrated content. After authorized deployment, check redirects and 404 status at the host, inspect Search Console coverage and test mobile layout with live ads. This review did not measure field performance or physical touch interaction.

Integrated Chrome testing exposed a missing initActiveLink function that interrupted shared script startup. Restored the implementation from the parent of 70c2414. Running python3 tests/mobile.py with Playwright and local Chrome then passed 43 pages at both widths with no uncaught page errors or document overflow. The test also checks that four energy results initialize at 320 pixels. External requests are blocked.
