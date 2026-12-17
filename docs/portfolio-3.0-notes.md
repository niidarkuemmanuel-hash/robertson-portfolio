# Portfolio 3.0 — editorial motion upgrade

This update is a distinct design for Emmanuel Robertson, not a reproduction of another portfolio. It includes the completed Customer Shopping Behavior EDA case study added in version 2.2.

## Changes
- Ink-blue hero with staggered headline reveal and portrait reveal; existing CV, social links and biography retained.
- Three factual portfolio highlights, responsive featured-project layout and all 18 project cards preserved.
- Scroll reveals, image hover movement and scroll progress, without third-party animation libraries; reduced-motion support and no deliberate hiding of essential content before JavaScript runs.
- Native keyboard-operable service accordions and enquiry links that select the relevant service in the existing Netlify contact form. No booking/payment service is added.
- Tablet/mobile navigation and layout refinements. The three service categories are based on the portfolio's existing areas of work.

## Verification
- Existing static validator passes all seven HTML pages; JavaScript syntax passes.
- Mock DOM checks pass for scroll reveal/stagger/progress, reduced motion, observer fallback, project filters, service selection and tablet navigation resize.
- All original project cards, existing homepage links, image references, original assets, CV, case-study pages (including the version 2.2 EDA page) and form configuration were checked against the version 2.2 working baseline.
- A real desktop/mobile browser visual test and Netlify form delivery test remain necessary before production deployment.

## Install and preview
Overlay the contents of the `portfolio-3.0-update` directory onto the existing portfolio repository (do not delete files or overwrite its .git directory). Run the existing validation commands and preview locally. Check all filters, project links, lightbox, CV, menu, responsive sizes, motion, keyboard navigation and form selection. Then commit the changes and deploy to a Netlify draft before the production site.
