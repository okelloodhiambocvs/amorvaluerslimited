# Amor Valuers Limited Website

A modern, responsive corporate website for **Amor Valuers Limited**, a Kenyan property valuation and real estate consultancy firm. The website presents the company's services, industries served, professional team, company information, contact channels, valuation enquiries, and other resources through a clean and accessible web experience.

The project has been developed as a frontend-first web application using React and TypeScript, with Vite providing the development and production build environment.

---

## Overview

The Amor Valuers Limited website is designed to provide prospective clients, property owners, financial institutions, investors, developers, and other stakeholders with a clear way to understand the company's professional services and make contact.

The website includes:

* Company information and corporate profile
* Property valuation services
* Asset valuation and related consultancy services
* Industry-specific service information
* Professional team profiles
* Office and contact information
* WhatsApp enquiry functionality
* Telephone and email contact links
* Valuation enquiry workflow
* Company profile PDF generation
* Testimonials and trust indicators
* Accessibility controls
* Search functionality
* Sitemap information
* Cookie and legal information
* Responsive navigation and mobile menu
* SEO metadata and structured data
* Responsive layouts for desktop, tablet, and mobile devices

The current release is suitable as an **MVP/demo deployment** and has been tested through the major user-facing flows before deployment.

---

# Technology Stack

## Frontend

### React

The application is built with React, providing the component-based architecture used throughout the website.

React is used for:

* Page rendering
* Reusable interface components
* Application state
* Modal interactions
* Navigation behaviour
* Form interactions
* Dynamic content

### TypeScript

TypeScript is used throughout the application to provide stronger type checking and improve maintainability.

The project uses TypeScript files including:

```text
.ts
.tsx
```

Type checking can be performed with:

```bash
npm run lint
```

---

## Build Tool

### Vite

Vite is used as the development server and production build tool.

Development:

```bash
npm run dev
```

Production build:

```bash
npm run build
```

Production preview:

```bash
npm run preview
```

The development server runs on port `3000`.

---

## Styling

The interface uses:

* Tailwind CSS
* Custom CSS
* Responsive utility classes
* Custom typography
* Responsive layouts
* Component-level styling

The visual system uses the company's corporate colour palette and typography to maintain a consistent brand presentation across the website.

---

## Icons

The project uses **Lucide React** for interface icons.

Examples include:

* Navigation icons
* Telephone icons
* WhatsApp/contact icons
* Accessibility controls
* Search icons
* Service icons
* Interface controls

---

## Animation

The application uses the **Motion** library for selected interface animations and transitions.

Animations are used carefully to improve the user experience without making navigation unnecessarily complicated.

---

## PDF Generation

The company profile download functionality uses **jsPDF**.

This allows the website to generate a downloadable company profile document directly from the application.

---

## Google Generative AI

The project includes the Google GenAI package for functionality that may require generative AI capabilities.

The implementation should be reviewed before production use if AI-powered functionality is enabled, particularly with regard to API credentials and environment variables.

---

# Project Structure

The main source code is organised under `src/`.

```text
amorvaluerslimited/
│
├── assets/
│
├── src/
│   │
│   ├── assets/
│   │   └── images/
│   │       ├── abel_onyango_portrait_*.jpg
│   │       ├── african_key_handover_*.jpg
│   │       ├── amor_valuers_logo_*.jpg
│   │       ├── david_mwangi_portrait_*.jpg
│   │       ├── ete_omondi_portrait_*.jpg
│   │       ├── hero_key_handover_*.jpg
│   │       ├── property_valuation_docs_*.jpg
│   │       ├── susan_karani_portrait_*.jpg
│   │       └── willis_misisare_portrait_*.jpg
│   │
│   ├── components/
│   │   ├── AccessibilityWidget.tsx
│   │   ├── ClientTestimonials.tsx
│   │   ├── CookieBanner.tsx
│   │   ├── FloatingActions.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── LegalModal.tsx
│   │   ├── Logo.tsx
│   │   ├── MegaMenu.tsx
│   │   ├── SearchModal.tsx
│   │   ├── SEOHead.tsx
│   │   ├── SitemapModal.tsx
│   │   ├── TrustIndicators.tsx
│   │   └── ValuationModal.tsx
│   │
│   ├── data/
│   │   └── companyData.ts
│   │
│   ├── pages/
│   │   ├── AboutUs.tsx
│   │   ├── Contact.tsx
│   │   ├── Home.tsx
│   │   ├── Industries.tsx
│   │   ├── NotFound.tsx
│   │   ├── OurTeam.tsx
│   │   ├── Services.tsx
│   │   └── WhyChooseUs.tsx
│   │
│   ├── utils/
│   │   └── downloadCompanyProfile.ts
│   │
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── types.ts
│   └── vite-env.d.ts
│
├── .env.example
├── .gitignore
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

# Application Architecture

The application follows a relatively simple component-based architecture.

## `App.tsx`

`App.tsx` acts as the main application layer and controls the overall page/navigation experience.

It brings together the main pages and shared application components.

---

## `pages/`

The `pages` directory contains the major website sections.

Current pages include:

### Home

```text
/
```

The landing page introduces Amor Valuers Limited, its services, value proposition, trust indicators, and enquiry options.

### About Us

```text
/about
```

Provides information about the company and its professional positioning.

### Services

```text
/services
```

Presents the company's core professional services.

### Industries

```text
/industries
```

Describes the industries and sectors served by the company.

### Why Choose Us

```text
/why-choose-us
```

Explains the company's value proposition and differentiators.

### Our Team

```text
/our-team
```

Presents the professional team.

### Contact

```text
/contact
```

Provides office information, contact channels, enquiry functionality, and WhatsApp communication.

### Not Found

The `NotFound.tsx` page provides the fallback experience for invalid application routes.

---

# Reusable Components

The `components` directory contains functionality shared across multiple pages.

## Header

Provides:

* Main navigation
* Company logo
* Contact shortcuts
* Desktop navigation
* Mobile navigation

## Footer

Provides:

* Company information
* Navigation
* Contact information
* Telephone links
* Email links
* Legal links

## Floating Actions

Provides persistent contact actions such as:

* Telephone
* WhatsApp
* Back-to-top functionality

## Valuation Modal

Provides a focused valuation enquiry workflow and allows users to send valuation information through WhatsApp.

## Search Modal

Provides website search functionality.

## Accessibility Widget

Provides accessibility-related controls including interface adjustments and other user assistance features.

## Client Testimonials

Displays client/testimonial content.

## Trust Indicators

Displays company credibility and trust-related information.

## Cookie Banner

Provides the cookie consent interface.

## Legal Modal

Displays legal and policy information.

## Sitemap Modal

Displays the website's XML sitemap information for reference.

## SEO Head

Updates page-specific:

* Document title
* Meta description
* Canonical URL
* Open Graph metadata
* Twitter metadata
* JSON-LD structured data

---

# Company Data

Company-specific information is centralised in:

```text
src/data/companyData.ts
```

This helps keep company information separate from presentation components.

Examples of information managed in this area include:

* Company details
* Office information
* Contact information
* Services
* Industry information
* Team information
* Other company content

Where possible, future updates should be made in the central data source instead of duplicating information throughout individual components.

---

# Contact Functionality

The website provides several direct communication channels.

## Telephone

Telephone links use the `tel:` protocol.

Example:

```text
tel:0710157145
```

## Email

Email links use the `mailto:` protocol.

## WhatsApp

The website provides WhatsApp enquiry links using the WhatsApp web/mobile protocol.

These links allow visitors to initiate conversations directly with the company.

---

# SEO

The website includes a basic SEO implementation designed to provide search engines with useful information about the company.

The implementation includes:

* Page titles
* Meta descriptions
* Canonical URLs
* Open Graph metadata
* Twitter metadata
* Schema.org structured data
* Company information
* Telephone details
* Email information
* Service information
* Geographic information
* Opening hours
* LinkedIn profile reference

The primary SEO implementation is located in:

```text
src/components/SEOHead.tsx
```

The base HTML metadata is located in:

```text
index.html
```

---

# Local Development

## Requirements

Before running the project locally, ensure the following are installed:

* Node.js
* npm
* Git

The project currently uses npm for dependency installation and scripts.

---

## Installation

Clone the repository and enter the project directory:

```bash
git clone <repository-url>
cd amorvaluerslimited
```

Install dependencies:

```bash
npm install
```

---

# Environment Variables

Environment configuration should be handled through environment files rather than committing secrets to the repository.

A template is provided:

```text
.env.example
```

Create your local environment file when required:

```text
.env
```

Do not commit `.env` to the repository.

Sensitive credentials, API keys, tokens, passwords, and private configuration should never be placed directly in source code or committed to Git.

---

# Running the Development Server

Start the development server:

```bash
npm run dev
```

The application is configured to run on:

```text
http://localhost:3000/
```

The Vite server is configured to listen on all host interfaces, which also makes local network testing possible.

---

# Testing the Application

The project has been tested progressively during development rather than relying only on whether the application compiles.

## 1. TypeScript Check

Run:

```bash
npm run lint
```

This currently executes:

```bash
tsc --noEmit
```

A successful result means TypeScript reports no compilation/type errors.

---

## 2. Production Build

Run:

```bash
npm run build
```

This creates the production build in:

```text
dist/
```

A successful build confirms that Vite can compile the application for production.

---

## 3. Production Preview

After building:

```bash
npm run preview
```

Vite will start a local server for the generated production build.

The preview should be tested separately from the development server.

---

# Functional Testing Checklist

The following core application areas have been tested during development.

## Navigation

* [x] Home
* [x] About
* [x] Services
* [x] Industries
* [x] Our Team
* [x] Why Choose Us
* [x] Contact
* [x] Header logo
* [x] Mobile menu

## Recovery / Routing

* [x] Home recovery link
* [x] About Us
* [x] Services
* [x] Industries
* [x] Our Team
* [x] Why Choose Us

## Contact

* [x] Telephone links
* [x] Email links
* [x] WhatsApp links
* [x] Contact page interactions
* [x] Floating contact actions

## User Interface

* [x] Desktop navigation
* [x] Mobile navigation
* [x] Responsive layouts
* [x] Modals
* [x] Search interface
* [x] Accessibility interface
* [x] Cookie banner
* [x] Legal information

## Production

* [x] Dependencies installed successfully
* [x] TypeScript check passed
* [x] Development server started successfully
* [x] Application loaded successfully
* [x] Browser console checked
* [x] Production build completed successfully

---

# Production Build

To generate a production build:

```bash
npm run build
```

The output is generated in:

```text
dist/
```

The `dist` directory should be treated as generated build output and should not normally be committed to Git when deploying through a platform that builds the project automatically.

---

# Deployment

The project is designed to work with modern static hosting platforms that support Vite applications.

Suitable deployment options include:

* Vercel
* Netlify
* Cloudflare Pages
* GitHub Pages with appropriate SPA configuration
* Other static hosting providers capable of serving a Vite build

A typical deployment process is:

```text
Developer
   │
   ▼
Git Repository
   │
   ▼
Hosting Platform
   │
   ▼
npm install
   │
   ▼
npm run build
   │
   ▼
dist/
   │
   ▼
Live Website
```

For production deployment, the hosting platform should be configured to serve the Vite application's SPA entry point for client-side routes.

---

# Recommended Deployment Checks

Before considering the production deployment complete, verify:

### Website

* [ ] Homepage loads
* [ ] All primary pages load
* [ ] Navigation works
* [ ] Mobile navigation works
* [ ] Contact functionality works
* [ ] WhatsApp links work
* [ ] Telephone links work
* [ ] Email links work

### SEO

* [ ] Page titles are correct
* [ ] Meta descriptions are correct
* [ ] Canonical URLs are correct
* [ ] Open Graph metadata is correct
* [ ] Structured data is valid
* [ ] Sitemap URLs match actual application routes
* [ ] Robots configuration is reviewed

### Performance

* [ ] Images load correctly
* [ ] Production assets load correctly
* [ ] No console errors
* [ ] No failed network requests
* [ ] Mobile performance is acceptable
* [ ] Large JavaScript chunks are reviewed

### Security

* [ ] No API keys committed
* [ ] No passwords committed
* [ ] No private credentials committed
* [ ] `.env` excluded from Git
* [ ] Production environment variables configured correctly

---

# Known Technical Improvements

The current application is suitable for an MVP/demo release, but several improvements have been identified for subsequent development.

## 1. Bundle Size

The production build currently reports a large JavaScript chunk above Vite's recommended 500 KB warning threshold.

The largest generated chunk is approximately 825 KB before gzip compression.

Potential future improvements include:

* Code splitting
* Lazy loading
* Dynamic imports
* Manual chunk configuration
* Reviewing large dependencies
* Loading non-critical functionality only when required

This is currently a **performance optimisation rather than a deployment blocker**.

---

## 2. Sitemap Routes

The sitemap component currently contains some routes that should be aligned with the application's actual route names.

The production sitemap should use the canonical application routes, including:

```text
/
 /about
 /services
 /industries
 /why-choose-us
 /our-team
 /contact
```

This should be corrected before treating the sitemap as the final production SEO sitemap.

---

## 3. Project Metadata

The current package metadata still contains the original project name:

```text
react-example
```

This should eventually be changed to a project-specific package name such as:

```text
amor-valuers-limited
```

This is a repository hygiene improvement and does not prevent the website from running.

---

## 4. Dependency Review

The dependency list should be periodically reviewed to identify:

* Unused packages
* Duplicate dependencies
* Packages that can be removed
* Packages that require updates
* Development dependencies that should not be included in production

---

## 5. Image Optimisation

Some image assets are relatively large.

Future optimisation can include:

* WebP/AVIF conversion
* Responsive image sizes
* Lazy loading
* Compression
* Better caching
* Local hosting of important SEO/social preview images

---

# Git Workflow

Development should use small, focused commits rather than combining unrelated changes.

Recommended commit style:

```text
feat: add valuation enquiry workflow
fix: correct sitemap routes
fix: improve mobile navigation
perf: optimise image loading
chore: clean project dependencies
docs: update project documentation
```

Each change should ideally follow:

```text
Change
  ↓
Test
  ↓
Review
  ↓
Commit
  ↓
Push
```

This makes it easier to identify and reverse individual changes.

---

# Suggested Development Workflow

For future changes, use:

```bash
npm install
npm run lint
npm run build
npm run dev
```

Then test the affected functionality in the browser.

Before committing:

```bash
git status
git diff
npm run lint
npm run build
```

After confirming everything works:

```bash
git add .
git commit -m "type: description"
git push
```

---

# Repository Hygiene

The following files/directories should normally remain excluded from Git:

```text
node_modules/
dist/
.env
```

The following project configuration files should normally be committed:

```text
package.json
package-lock.json / bun.lock
tsconfig.json
vite.config.ts
.env.example
.gitignore
README.md
```

The exact lockfile strategy should remain consistent with the package manager used by the project.

---

# Current MVP Status

The Amor Valuers Limited website has reached a functional MVP/demo stage.

### Current status

```text
Development server       PASS
TypeScript checking      PASS
Production build         PASS
Core navigation          PASS
Responsive navigation    PASS
Primary pages            PASS
Contact functionality    PASS
WhatsApp functionality   PASS
Telephone links          PASS
Email links              PASS
Accessibility features   PASS
Search                   PASS
Valuation workflow       PASS
Company profile PDF      PASS
Browser console          PASS
```

The project can therefore proceed to repository publication and demo hosting.

The remaining items identified in this README are primarily **production hardening, SEO cleanup, performance optimisation, and repository maintenance** rather than blockers to demonstrating the current application.

---

# Future Roadmap

Potential future improvements include:

1. Correct and publish the final XML sitemap.
2. Add production robots configuration.
3. Improve image optimisation.
4. Reduce the main JavaScript bundle size.
5. Review and remove unused dependencies.
6. Improve automated testing coverage.
7. Add form validation and stronger error handling where appropriate.
8. Add analytics after confirming the company's privacy requirements.
9. Improve accessibility testing with automated tools.
10. Add automated CI checks before deployment.
11. Configure a production domain and HTTPS.
12. Perform a final SEO audit after deployment.
13. Monitor production errors and performance.
14. Introduce automated deployment through the Git repository.

---

# Contributing

Changes should be kept focused and easy to review.

Before opening a pull request or pushing a significant change:

```bash
npm run lint
npm run build
```

Then manually test the affected user flow.

Commit messages should clearly describe the purpose of the change.

---

# License

This project is developed for **Amor Valuers Limited**.

Unless otherwise agreed with the project owner, the website's source code, branding, company information, images, content, and other proprietary materials should not be reproduced, redistributed, or reused for unrelated projects.

---

## Amor Valuers Limited

**Property Valuation • Asset Valuation • Real Estate Consultancy • Advisory Services**

Website:

```text
https://amorvaluers.co.ke
```

The project is maintained as a professional corporate web presence for Amor Valuers Limited and is intended to provide clients and stakeholders with accessible, reliable, and straightforward information about the company's services.
