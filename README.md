# Emmanuel Robertson — Professional Portfolio

[Live portfolio](https://robertson-portfolio.netlify.app/) · Business Analytics, Graphic Design and Frontend Development.

A responsive static portfolio using HTML, CSS and vanilla JavaScript, with a distinct ink-blue editorial design, featured case studies and a Rend Solutions service enquiry section. No build or npm installation is required. Subtle, dependency-free motion respects system reduced-motion preferences.

## Selected work
- [Customer Churn Prediction](projects/customer-churn-prediction.html): historical telecom classification, calibrated random forest, grouped independent evaluation, and [interactive dashboard](https://robertson-churn-intelligence.netlify.app/).
- [Retail Intelligence](projects/dashboard.html): synthetic Ghanaian retail analytics.
- [Global Residential Investment Analysis](projects/global-residential-investment.html): collaborative academic case study.
- [Customer Shopping Behavior Analysis](projects/eda.html): completed Python EDA case study with simulated transactions.
- Graphic design gallery, client website and explicitly labelled planned projects.
- [Professional CV](documents/Emmanuel_Robertson_CV.pdf).

## Structure
`index.html` is the homepage; `css/` and `js/` hold shared styles and interactions; `images/` and `documents/` hold original assets; `projects/` contains case studies; `scripts/` contains validation; `docs/` contains maintenance notes.

## Local preview
From the repository root: `python3 -m http.server 8000`, then visit http://localhost:8000.

## Validation
Run `python3 scripts/validate.py` and `node --check js/main.js`. Test filters, mobile navigation, image viewer, CV and project links manually. Verify scroll motion, reduced-motion mode, service accordions and the enquiry dropdown.

## Deployment
The existing Netlify site can be deployed manually from the linked repository folder using `npx netlify-cli@17.38.1 deploy --dir=.` for a draft, then `npx netlify-cli@17.38.1 deploy --prod --dir=.` after review. Do not create a new site. Confirm the linked site before deployment. Netlify Forms detection must be enabled; test a real enquiry after deployment. Local previews cannot verify delivery.

## Maintenance
Keep a single root website; see [maintenance notes](docs/maintenance.md). Existing artwork and CV are preserved. No blanket redistribution licence is granted for client artwork or academic group material.

## Optional analytics (Portfolio 3.1)
The portfolio uses consent-gated Google Analytics on the eight content pages of the production hostname only. See [privacy notice](privacy.html) and [analytics maintenance and testing](docs/portfolio-3.1-analytics.md).

## Portfolio 3.2
Adds the customer churn case study, responsive spotlight, optimized WebP assets, and a sitemap entry. Existing design work, original project pages and consent behavior are retained.
