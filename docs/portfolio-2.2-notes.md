# Portfolio 2.2 upgrade

## Changes
- Replace the EDA placeholder with a completed, clearly labeled synthetic-data case study.
- Add the project card beside other completed analytics projects and three verified charts.
- Use compressed WebP copies of the source cover and chart files.
- Add more visible one-time hero and staggered scroll animations, animated decorative analytics bars, desktop navigation underlines and a frame-throttled scroll progress indicator. Content is not hidden before JS runs; honor prefers-reduced-motion.
- Update sitemap and README; preserve other project content, existing images, CV, forms and deployment settings.

## Checks performed
- Existing HTML validator: 7 pages passed.
- Node JavaScript syntax check passed.
- Case-study image dimensions, internal links, sitemap and disclosure checks passed.
- Mock-DOM test for observer initialization, one-time animation, reduced-motion and no-observer fallback passed.
- Full browser interaction/visual check could not run because the execution environment's Chromium binary is missing. Complete the following manual checks before publishing.

## Manual release checks
- Homepage on desktop and narrow/mobile windows; ensure no horizontal overflow.
- Hero entrance, staggered one-time scroll motion, animated expertise bars, scroll progress indicator, buttons and project hover.
- Analytics filter shows new EDA card; its cover and case-study charts load.
- Navigation, mobile menu, image lightbox, CV download and existing project links remain functional.
- Turn on Reduce Motion in macOS Accessibility and reload: no entrance or hover movement.
- Netlify draft preview first; test existing contact form workflow after production deploy.
