# Tanmay Singh - Personal Portfolio

![Portfolio screenshot](docs/screenshot-home.png)

> Personal portfolio website with my projects, skills, education, certificates, and coding profiles, built with Next.js.

## Quick Links

| | |
|---|---|
| Live portfolio | [tanmayportfolio-five.vercel.app](https://tanmayportfolio-five.vercel.app) |
| This repository | [TanmaySingh2711/tanmay_portfolio](https://github.com/TanmaySingh2711/tanmay_portfolio) |
| AI resume | [public/resume-ai.pdf](public/resume-ai.pdf) |
| Data resume | [public/resume-data.pdf](public/resume-data.pdf) |
| GitHub profile | [TanmaySingh2711](https://github.com/TanmaySingh2711) |
| LinkedIn | [tanmaysingh2711](https://www.linkedin.com/in/tanmaysingh2711/) |
| GeeksforGeeks | [tanmaysiaq6p](https://www.geeksforgeeks.org/profile/tanmaysiaq6p) |
| HackerRank | [tanmaysingh4628](https://www.hackerrank.com/profile/tanmaysingh4628) |
| LeetCode | [vcYjoLhKrp](https://leetcode.com/u/vcYjoLhKrp/) |

## Screenshots

### Home page (dark mode)

![Portfolio home page in dark mode](docs/screenshot-home.png)

### Home page (light mode)

![Portfolio home page in light mode](docs/screenshot-light.png)

### Projects

![Projects section with seven project cards](docs/screenshot-projects.png)

### Technical Skills

![Technical Skills section grouped into seven categories](docs/screenshot-skills.png)

### Mobile

<img src="docs/screenshot-mobile.png" alt="Portfolio home page on a phone" width="300">

The best preview is the live site: **[tanmayportfolio-five.vercel.app](https://tanmayportfolio-five.vercel.app)**.

## Table of Contents

- [Screenshots](#screenshots)
- [Overview](#overview)
- [Website Sections](#website-sections)
- [Tech Stack](#tech-stack)
- [Featured Projects](#featured-projects)
- [Resumes](#resumes)
- [Certifications and Certificate Files](#certifications-and-certificate-files)
- [Requirements](#requirements)
- [Installation](#installation)
- [One-Click Setup](#one-click-setup)
- [Run Locally](#run-locally)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [CI / GitHub Actions](#ci--github-actions)
- [Deployment](#deployment)
- [Environment and Configuration](#environment-and-configuration)
- [License](#license)
- [Author and Contact](#author-and-contact)

## Overview

This is a single-page portfolio website. Visitors can read a short introduction, see my education and skills, browse my projects with links to their code, open my resumes and certificates, and find my coding profiles and contact details.

It supports light and dark mode. The navigation bar scrolls smoothly to each section, and an underline slides to the link of the section you are reading.

All the content (text, skills, projects, links) is stored in one file, [src/data/portfolio.ts](src/data/portfolio.ts). To change what the website shows, edit that file instead of the components.

## Website Sections

The page shows these sections, in this order:

| Section | What it shows |
|---|---|
| Hero | Name, title, short summary, **AI Resume**, **Data Resume**, and **View Projects** buttons, and GitHub / LinkedIn / email icons |
| About | A few short paragraphs about me |
| Education | Degree, college, location, years, and CGPA |
| Technical Skills | Seven groups that combine the skills from both resumes: languages, AI & ML, generative AI & agentic AI, data analysis & visualization, frameworks & libraries, APIs & databases, and developer tools |
| Projects | Project cards with a screenshot, the tech stack, five short highlights, and a **View on GitHub** button |
| Coding Profiles | Links to GeeksforGeeks, HackerRank, and LeetCode |
| Hackathons | Hackathon participation, each with a link to its certificate |
| Certifications | Course certificates, each with a **View Certificate** button |
| Courses | Workshops I completed, each with a **View Certificate** button |
| Contact | Phone, email, GitHub, and LinkedIn |

## Tech Stack

**Framework and language**

- [Next.js](https://nextjs.org) 16 (App Router)
- [React](https://react.dev) 19
- [TypeScript](https://www.typescriptlang.org)

**Styling and UI**

- [Tailwind CSS](https://tailwindcss.com) v4
- CSS scroll-driven animations for the fade-in on each section (no animation library, and it turns off for visitors who prefer reduced motion)
- [Lucide React](https://lucide.dev) and [React Icons](https://react-icons.github.io/react-icons/) for icons
- [next-themes](https://github.com/pacocoursey/next-themes) for light / dark / system theme
- `clsx` for combining class names

**Tooling**

- ESLint with `eslint-config-next`
- GitHub Actions for CI

**Hosting**

- [Vercel](https://vercel.com)

The website also generates its own SEO files with Next.js: page metadata, Open Graph image, `sitemap.xml`, `robots.txt`, web app manifest, and favicons (all in [src/app/](src/app/)).

## Featured Projects

| Project | Description | Main tech | Code |
|---|---|---|---|
| Academic Research Assistant | Answers questions about research paper PDFs with page-level citations, running fully offline with RAG and a local LLM | Python, Flask, FAISS, Sentence-Transformers, Ollama | [GitHub](https://github.com/TanmaySingh2711/academic-research-assistant) |
| Razorpay Agentic Commerce | An AI shopping assistant that completes purchases with approval checks and Razorpay test payments | TypeScript, Next.js, PostgreSQL, Gemini API, Razorpay API | [GitHub](https://github.com/TanmaySingh2711/razorpay-agentic-commerce) |
| Glitch Hunter – AI Game Testing System | A reinforcement learning agent plays a game and a live dashboard shows the bugs it finds | Python, Stable-Baselines3, Gymnasium, Flask | [GitHub](https://github.com/TanmaySingh2711/glitch_hunter_project) |
| CNN-Based Gesture Controlled Pac-Man | Plays a Pac-Man-style game using hand gestures from the webcam, recognized by a CNN | Python, PyTorch, OpenCV, CUDA, Pygame | [GitHub](https://github.com/TanmaySingh2711/gesture-controlled-game) |
| E-commerce Sales Analysis | Cleans two years of synthetic online store data in MySQL and answers 15 business questions with SQL | MySQL, SQL, Python, GitHub Actions | [GitHub](https://github.com/TanmaySingh2711/ecommerce-sales-analysis) |
| Retail Sales Dashboard | A 4-page Power BI report on sales, targets, and profit for 20 fictional retail stores | Power BI, DAX, Power Query, Python | [GitHub](https://github.com/TanmaySingh2711/retail-sales-dashboard) |
| Customer Churn Analysis | Finds which telecom customers leave most often, using statistical tests and a Logistic Regression model | Python, Pandas, SciPy, scikit-learn, Seaborn | [GitHub](https://github.com/TanmaySingh2711/customer-churn-analysis) |

## Resumes

- AI roles: [public/resume-ai.pdf](public/resume-ai.pdf)
- Data roles: [public/resume-data.pdf](public/resume-data.pdf)
- On the website, the **AI Resume** and **Data Resume** buttons in the Hero section open these files in a new tab.
- To update one, replace its PDF (keep the same file name) and push.

## Certifications and Certificate Files

All certificate PDFs are in [public/certificates/](public/certificates/). Each website card links to its file, for example `/certificates/hackathon-24-kssem.pdf`. The button says **View Certificate** for PDFs and **Verify Certificate** for any other kind of link.

**Certifications section**

| Certificate | Issuer | Year | File |
|---|---|---|---|
| Introduction to Machine Learning | VOIS | 2025 | `introduction-to-machine-learning-vois.pdf` |
| Getting Started with Artificial Intelligence | IBM SkillsBuild | 2024 | `getting-started-with-ai-ibm.pdf` |
| Generative AI Literacy | IT-ITeS SSC / FutureSkills Prime | 2025 | `generative-ai-literacy-futureskills.pdf` |

**Hackathons section**

| Event | Level | Year | File |
|---|---|---|---|
| Hire-4-Thon | National | 2026 | `hire-4-thon-national-hackathon.pdf` |
| Hackathon-24 | College | 2024 | `hackathon-24-kssem.pdf` |

**Courses section**

| Course | Provider | Year | File |
|---|---|---|---|
| Cloud Computing Workshop (AWS) | Cloud Institution | 2026 | `cloud-computing-aws-workshop-cloud-institution.pdf` |
| Agentic AI Projects Workshop | Hebbale Academy | 2025 | `agentic-ai-projects-workshop-hebbale-academy.pdf` |
| Advanced Excel, Power BI, and Tableau Workshop | SFJ Business Solutions | 2025 | `excel-power-bi-tableau-workshop-sfj.pdf` |

To add one, put the PDF in `public/certificates/` and add an entry to `certifications`, `hackathons`, or `courses` in [src/data/portfolio.ts](src/data/portfolio.ts).

## Requirements

- [Node.js](https://nodejs.org) 20.9 or newer (set in `engines` in `package.json`; the setup scripts check it)
- npm (comes with Node.js)
- [Git](https://git-scm.com), to clone the repository

It runs on Windows, macOS, and Linux.

## Installation

These steps are for the author and for anyone given written permission (see [License](#license)).

```bash
git clone https://github.com/TanmaySingh2711/tanmay_portfolio.git
cd tanmay_portfolio
npm install
```

## One-Click Setup

The repository has setup scripts that check your Node.js version and install the dependencies for you.

**Windows**

```text
setup.bat
```

**macOS / Linux**

```bash
./setup.sh
```

To start the site in one step, use the launcher for your system:

- **Windows:** double-click `run_portfolio.bat`. The window opens in the center of the screen.
- **macOS / Linux:** run `./run_portfolio.sh` in a terminal.

Both run the setup first if dependencies are missing, start the dev server, and open the site in your browser as soon as the server is up (usually within 4 seconds). Press **Esc** to stop the server; Ctrl+C is ignored, so the site cannot be stopped by accident. If the site is already running, they just open the browser.

## Run Locally

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). The page reloads automatically when you save a file.

## Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Serves the production build |
| `npm run lint` | Checks the code with ESLint |
| `npm run typecheck` | Generates route types and checks TypeScript |

## Project Structure

```text
docs/                Screenshots used in this README
src/
  app/               Layout, page, metadata, icons, sitemap, robots, error and 404 pages
  components/        Navbar, Footer, and the theme provider and toggle
    sections/        One component per website section
    ui/              Shared pieces (Section, SectionHeading, CredentialCard, CardLink)
  data/portfolio.ts  All the website content
  lib/utils.ts       Small helper for combining class names
public/
  resume-ai.pdf      Resume for AI roles
  resume-data.pdf    Resume for data roles
  certificates/      Certificate PDFs
  projects/          Project screenshots shown on each project card
.github/workflows/   CI workflow
setup.bat, setup.sh  One-click setup scripts
run_portfolio.bat    Windows launcher: starts the dev server and opens the site
run_portfolio.sh     macOS / Linux launcher: same as run_portfolio.bat
```

## CI / GitHub Actions

The workflow is [.github/workflows/ci.yml](.github/workflows/ci.yml), named **CI**. It runs on every push to `main` and on every pull request. A newer run on the same branch cancels the older one.

| Job | What it does | Runs on |
|---|---|---|
| Lint | `npm run lint` (fails on any warning, not only errors), then `npm audit --omit=dev --audit-level=high` for the packages the site ships | Ubuntu |
| Type check | `npm run typecheck` | Ubuntu |
| Build | `npm ci` and `npm run build` | Ubuntu, macOS, Windows |
| One-click setup | Runs `setup.sh` or `setup.bat`, then checks that Next.js is installed | Ubuntu, macOS, Windows |

All jobs use Node.js 22.

## Deployment

The live site is hosted on [Vercel](https://vercel.com) at [tanmayportfolio-five.vercel.app](https://tanmayportfolio-five.vercel.app). Vercel builds the Next.js app and deploys it whenever changes are pushed to the repository.

There is no Vercel config file in the repo; deployment is managed from the Vercel dashboard. The site address used for SEO files (`siteUrl`) is set in [src/data/portfolio.ts](src/data/portfolio.ts), so update it there if the domain ever changes.

## Environment and Configuration

No environment variables are needed. You can run and build the project without a `.env` file, and there are no API keys or secrets in the code.

Other configuration lives in these files:

- [next.config.ts](next.config.ts): hides the `X-Powered-By` header and adds basic security headers
- [eslint.config.mjs](eslint.config.mjs) and [tsconfig.json](tsconfig.json): lint and TypeScript settings
- [src/app/globals.css](src/app/globals.css): theme colors for light and dark mode

## License

Copyright (c) 2026 Tanmay Singh. All rights reserved. This project is proprietary: nobody may use, copy, modify, fork, deploy or redistribute any part of it without written permission from the author. See [LICENSE](LICENSE).

## Author and Contact

Built and maintained by **Tanmay Singh**.

- Portfolio: [tanmayportfolio-five.vercel.app](https://tanmayportfolio-five.vercel.app)
- Email: [tanmaysingh8970@gmail.com](mailto:tanmaysingh8970@gmail.com)
- LinkedIn: [tanmaysingh2711](https://www.linkedin.com/in/tanmaysingh2711/)
- GitHub: [TanmaySingh2711](https://github.com/TanmaySingh2711)
- GeeksforGeeks: [tanmaysiaq6p](https://www.geeksforgeeks.org/profile/tanmaysiaq6p)
- HackerRank: [tanmaysingh4628](https://www.hackerrank.com/profile/tanmaysingh4628)
- LeetCode: [vcYjoLhKrp](https://leetcode.com/u/vcYjoLhKrp/)
