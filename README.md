# Emmanuel Robertson — Professional Portfolio

[Live portfolio](https://robertson-portfolio.netlify.app/) · Business Analytics, Graphic Design and Frontend Development.

A responsive static portfolio using HTML, CSS and vanilla JavaScript. No build or npm installation is required.

## Selected work
- [Retail Intelligence](projects/dashboard.html): synthetic Ghanaian retail analytics.
- [Global Residential Investment Analysis](projects/global-residential-investment.html): collaborative academic case study.
- Graphic design gallery, client website and explicitly labelled planned projects.
- [Professional CV](documents/Emmanuel_Robertson_CV.pdf).

## Structure
`index.html` is the homepage; `css/` and `js/` hold shared styles and interactions; `images/` and `documents/` hold original assets; `projects/` contains case studies; `scripts/` contains validation; `docs/` contains maintenance notes.

## Local preview
From the repository root: `python3 -m http.server 8000`, then visit http://localhost:8000.

## Validation
Run `python3 scripts/validate.py` and `node --check js/main.js`. Test filters, mobile navigation, image viewer, CV and project links manually.

## Deployment
The existing Netlify site can be deployed manually from the linked repository folder using `npx netlify-cli@17.38.1 deploy --dir=.` for a draft, then `npx netlify-cli@17.38.1 deploy --prod --dir=.` after review. Do not create a new site. Confirm the linked site before deployment. Netlify Forms detection must be enabled; test a real enquiry after deployment. Local previews cannot verify delivery.

## Maintenance
Keep a single root website; see [maintenance notes](docs/maintenance.md). Existing artwork and CV are preserved. No blanket redistribution licence is granted for client artwork or academic group material.
