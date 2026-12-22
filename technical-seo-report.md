# Technical SEO and mobile review

Reviewed static files on codex/seo against 70c2414. The 43 URLs in sitemap.xml match the 43 public HTML pages excluding the noindex 404. Each has the expected HTTPS canonical and viewport tag. Each route appears in the internal anchor inventory. The only additional root-relative anchor destination was the existing robots.txt. The general robots group permits public pages and references the sitemap. No sitemap or robots change was warranted.

Added the missing explicit 301 mapping from /clusters.html to /clusters in _redirects to match the other pages. Confirmed a source entry for every public HTML file. This is a configuration check. Actual host responses and search engine indexing remain unverified.

In Chrome using Python Playwright with local files mapped to HTTP requests and external traffic blocked, compared document scroll width with viewport width on all 43 pages at 320 and 390 CSS pixels. Wide tables caused overflow on multiple calculators and the 529 growth guide at 320 pixels, and on life insurance at 390. Updated assets/css/base.css to reduce horizontal cell padding and keep scrolling inside tables through 480 pixels. Rerunning both widths found zero pages with document overflow. git diff --check passed.

Before release, repeat checks with integrated content. After authorized deployment, check redirects and 404 status at the host, inspect Search Console coverage and test mobile layout with live ads. This review did not measure field performance or physical touch interaction.

Integrated Chrome testing exposed a missing initActiveLink function that interrupted shared script startup. Restored the implementation from the parent of 70c2414. Running python3 tests/mobile.py with Playwright and local Chrome then passed 43 pages at both widths with no uncaught page errors or document overflow. The test also checks that four energy results initialize at 320 pixels. External requests are blocked.

## Public production check on December 22, 2026

Public GETs to https://usfincalc.com returned 200 for all 43 sitemap URLs. Live and local sitemap URL sets matched. All 43 HTML canonicals matched their requested URL and none had a noindex meta tag. robots.txt, sitemap.xml and ads.txt returned 200. The clusters.html alias returned 308 to /clusters, and an intentionally absent page returned 404. This verifies observed host behavior only. Search Console indexing and Googlebot rendering remain unverified.

**Release blocker.** In a fresh Chrome session at 390 pixels with third-party requests blocked, all 21 public calculator routes raised `initActiveLink is not defined` and retained initial placeholders. Public assets/js/core.js calls the missing function. Public solar HTML also still defaults to 30% and advertises the obsolete 2032 cutoff. HTTP success alone missed this failure. The local branch restores the function and corrects the credit. After an approved release repeat the public browser checks and verify the served asset versions before requesting review.

Updated sitemap modification dates for the 12 newly edited guides and both wage tools, and synchronized the guides’ JSON-LD modification dates. Local mobile tests now check calculator exports on every calculator page at both widths.
