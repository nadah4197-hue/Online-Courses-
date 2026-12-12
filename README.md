# Academia — Online Courses

A responsive, component-based online education website prototype built with Angular. Academia showcases a course catalog, category-based pricing, a learning-track selection interface and a reusable navigation and footer layout.

## Features

- Six routed sections: Home, All Courses, About, Team (sample learning tracks), Pricing and Contact.
- Course cards and subject categories with scroll-triggered animations.
- Interactive category filtering and sample learning-track selection using Angular inputs and outputs.
- Responsive Bootstrap layout, mobile navigation and Font Awesome icons.
- Local image assets and a demonstration newsletter interface.
- Hash-based routing for static hosting and a GitHub Actions production-build workflow.

> This is a front-end portfolio project. Course content and prices are illustrative; it does not implement authentication, enrollment, payments, real subscriptions, or a backend API.

## Tech stack

| Technology | Purpose |
| --- | --- |
| Angular 18 | Components, templates, routing and forms |
| TypeScript 5.5 | Application logic |
| Bootstrap 5.3 | Responsive layout and UI utilities |
| Font Awesome 6 | Icons |
| HTML5 and CSS3 | Structure, styling and animation |
| RxJS 7.8 | Reactive navigation events |

## Run locally

Prerequisites: Node.js 22 and npm.

```bash
npm ci
npm start
```

Open `http://localhost:4200/`.

## Build and test

```bash
npm run build
npm test
```

The production browser bundle is generated under `dist/online-courses/browser/`. Unit tests use Jasmine and Karma and require a compatible Chrome installation.

## Project structure

```text
online-courses/
├── .github/workflows/build.yml   # Build automation
├── public/                      # Favicon
├── src/
│   ├── app/
│   │   ├── header/              # Navigation and page heading
│   │   ├── home/                # Landing content
│   │   ├── all-courses/         # Catalog and categories
│   │   ├── about/               # Project introduction
│   │   ├── team/                # Learning tracks
│   │   ├── pricing/             # Category filter
│   │   ├── contact/             # Demo contact page
│   │   ├── footer/              # Footer and demo newsletter
│   │   ├── app-routing.module.ts
│   │   └── app.module.ts
│   ├── assets/                   # Local images
│   └── styles.css
├── angular.json
├── package.json
└── package-lock.json
```

## Optional static deployment

For this GitHub Pages project site (`Online-Courses-`), build with:

```bash
npm run build -- --base-href /Online-Courses-/
```

Publish the contents of `dist/online-courses/browser/` through a GitHub Pages deployment workflow or a publishing branch. Hash-based routing avoids server-side route fallback requirements. No live deployment is included in this repository yet.

## Credits and asset rights

The original project footer credits Colorlib for the Academia design template; that attribution has been retained. The supplied image assets are preserved. Verify the original template and image license terms before publishing publicly or reusing them commercially. No new project-wide license is asserted without confirmation of the relevant rights.
