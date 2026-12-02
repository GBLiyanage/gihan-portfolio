# GB Portfolio — QA Engineer & Software Developer

A sleek, modern dark-mode portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## Quick Customization (2 Minutes)

Almost everything on the website is driven by a single configuration file:

- **`src/data/portfolio.ts`** — Edit your name, role badge, bio, availability status, email, social links, interactive Hero QA pipeline suites, featured projects, skills, career timeline, and certifications.
- **`public/images/`** — Replace `project-aegisqa.jpg`, `project-pulsegate.jpg`, or `project-devflow.jpg` with your own screenshots or visuals (recommended 16:9 ratio).
- **Resume PDF** — Drop your `resume.pdf` into `public/resume.pdf` and update `resumeUrl: "/resume.pdf"` inside `src/data/portfolio.ts`.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Production Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

Push this repository to GitHub and import it at [vercel.com/new](https://vercel.com/new) — zero additional configuration required.
