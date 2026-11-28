# Fursa – Official Website

Fursa is an AI-assisted recruitment platform built for Bahrain. It connects fresh graduates and entry-level job seekers with employers by analysing CVs, matching candidates to suitable roles, and explaining every result in plain language.

This repository contains the source code for Fursa's official website.

---

## Table of Contents

- [About the Project](#about-the-project)
- [Website Pages](#website-pages)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Brand Identity](#brand-identity)
- [Contact](#contact)
- [Contributors](#contributors)

---

## About the Project

The official website introduces Fursa to job seekers, employers, and partners. It explains what the platform does, who it serves, how its matching and ranking work, and how to get in touch with the team.

> **Note:** This repository contains the **informational / marketing website only**. It is independent from the main Fursa recruitment platform and does not share code or configuration with it. Links into the platform (such as *Find a Job* and *Post a Job*) are configured separately; see [Configuration](#configuration).

Fursa is developed by students of the Department of Computer Science, College of Information Technology, University of Bahrain.

---

## Website Pages

| Page | Route | Description |
| --- | --- | --- |
| **Home** | `/` | Introduction to Fursa, key features, how it serves both job seekers and employers, and a link to the demo. |
| **About** | `/about/` | Fursa's purpose, objectives, and the team behind it. |
| **Solutions** | `/solutions/` | Solutions for job seekers and for employers (SMEs). |
| **Features** | `/features/` | Benefits, technical capabilities, target audience, competitive edge, and pricing. |
| **Demo** | `/demo/` | Product demonstration video with a step-by-step walkthrough. |
| **Contact** | `/contact/` | Contact form, official email, and team LinkedIn profiles. |

A custom **404** page is also included.

---

## Features

- **Responsive design:** layouts adapt to desktop, tablet, and mobile, with an accessible mobile navigation menu.
- **AI-assisted recruitment platform overview:** a clear explanation of smart CV analysis, intelligent job matching, transparent ranking, and actionable CV feedback.
- **Job seeker and employer solutions:** dedicated content for both sides of the hiring process.
- **Matching score explanation:** a visual breakdown of how each candidate's match score is weighted (skills, CV relevance, education, job preferences, and experience).
- **CV Optimizer information:** details of the CV strength score, feedback on weak sections, and suggested rewrites.
- **Contact information and team links:** an official email address, a contact form, and LinkedIn profiles for each team member.
- **Accessibility and performance:**
  - Semantic HTML, keyboard-friendly navigation, and support for reduced-motion preferences.
  - Optimised WebP images.
  - The site stays fully usable without JavaScript.
- **SEO:** canonical URLs, Open Graph metadata, structured data (Schema.org `Organization`), an automatically generated sitemap, and `robots.txt`.

---

## Tech Stack

| Technology | Purpose |
| --- | --- |
| [Astro](https://astro.build/) | Static site framework |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe configuration, content, and scripts (strict mode) |
| CSS | Custom styling with design tokens (CSS custom properties) |
| [Cairo](https://fonts.google.com/specimen/Cairo) via [Fontsource](https://fontsource.org/fonts/cairo) | Self-hosted brand typeface |
| [`@astrojs/sitemap`](https://docs.astro.build/en/guides/integrations-guide/sitemap/) | Sitemap generation |
| [`@astrojs/check`](https://docs.astro.build/en/reference/cli-reference/#astro-check) | Type checking during the production build |
| `astro:assets` | Image optimisation (responsive WebP output) |

---

## Project Structure

```text
├── public/                 # Static files served as-is (favicons, Open Graph image, robots.txt)
├── src/
│   ├── assets/brand/       # Official brand images (Fursa logo, key mark, University of Bahrain logo)
│   ├── components/         # Reusable Astro components (header, footer, logo, cards, video embed, contact form, …)
│   ├── config/
│   │   └── site.ts         # Central site configuration (contact details, links, demo video)
│   ├── content/
│   │   └── en/             # All English page copy, one file per page plus shared text
│   ├── i18n/               # Locale registry (English today; structured for adding Arabic)
│   ├── layouts/            # Base page layout (metadata, fonts, header, footer)
│   ├── pages/              # One file per route (file-based routing)
│   ├── scripts/            # Client-side enhancements (mobile menu, scroll effects)
│   └── styles/             # Global styles and brand design tokens
├── astro.config.mjs        # Astro configuration
├── package.json
└── tsconfig.json
```

**Key conventions**

- **Text** lives in `src/content/en/`, separate from the markup. To edit wording, change the content files instead of the pages.
- **Settings that may change** (emails, URLs, video links) live in `src/config/site.ts`.
- **Brand colours and type scales** are defined once in `src/styles/tokens.css`.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) **22.23.4 or later**, as required by the installed Astro version
- npm (included with Node.js)

### Installation

```bash
git clone <repository-url>
cd Fursa-website
npm install
```

### Run the development server

```bash
npm run dev
```

The site will be available at `http://localhost:4321`.

### Build for production

```bash
npm run build
```

This runs `astro check` (type checking) followed by `astro build`. The static output is written to `dist/`.

### Preview the production build

```bash
npm run preview
```

---

## Configuration

All configurable values live in [`src/config/site.ts`](src/config/site.ts). Values that are still awaiting confirmation are set to `null`. While a value is `null`, the website shows a **"Coming soon"** label in its place and does not render a clickable link. To go live, replace `null` with the real value; no other file needs to change.

| Setting | Description |
| --- | --- |
| `url` | Production domain, used for canonical URLs, the sitemap, and social cards. |
| `contact.email` | Official contact email, shown in the footer and on the Contact page as a `mailto:` link. |
| `contact.formspreeEndpoint` | [Formspree](https://formspree.io/) endpoint for the contact form. While `null`, the form is displayed but cannot be submitted. |
| `platform.findJobUrl` | Link to the job seeker area of the Fursa platform. |
| `platform.postJobUrl` | Link to the employer area of the Fursa platform. |
| `demoVideoEmbedUrl` | **Embed** URL of the demo video, e.g. `https://www.youtube-nocookie.com/embed/VIDEO_ID`. While `null`, a branded placeholder is shown. |
| `teamLinkedIn` | LinkedIn profile URLs for each team member, keyed by member ID. |

Example:

```ts
contact: {
  email: 'info@fursabh.com' as Pending,
  formspreeEndpoint: null as Pending,
},
```

---

## Brand Identity

The website follows the official Fursa Brand Identity Style Board.

| Colour | Hex | Meaning |
| --- | --- | --- |
| Primary Blue | `#0E2A47` | Trust, professionalism, stability |
| Teal | `#00A896` | Growth, opportunity, innovation |
| Light Mint | `#E6F6F2` | Clarity, freshness, positivity |
| Soft Gray | `#E5EAF0` | Balance, simplicity, focus |
| Background | `#FAFBFC` | Clean, open, modern |

**Typography:** [Cairo](https://fonts.google.com/specimen/Cairo), self-hosted in weights 400, 600, 700, and 800.

---

## Contact

- **Email:** [info@fursabh.com](mailto:info@fursabh.com)
- **Website:** [fursabh.com](https://fursabh.com) (planned production domain)

---

## Contributors

| Name | Role | LinkedIn |
| --- | --- | --- |
| Nawraa Abdulhadi | Frontend Developer | [Profile](https://www.linkedin.com/in/nawraa-ahmed-10a98a309) |
| Fatema Albasri | Backend Developer | [Profile](https://www.linkedin.com/in/fatema-albasri5) |
| Zainab Mohammed | Frontend Developer | [Profile](https://www.linkedin.com/in/zainab-almeshaimaa) |

<sub>Department of Computer Science · College of Information Technology · University of Bahrain</sub>
