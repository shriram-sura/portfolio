# Shriram Sura — Personal Developer Portfolio (V2)

Editorial, dual-theme personal portfolio for **Shriram Sura** (AI & Software Engineering), built with Next.js App Router, React, TypeScript, Tailwind CSS, Motion, and Lucide icons.

## Routes

- `/` — Main portfolio (Hero, Selected Work, Professional Experience, About & Education, Technical Skills, Hackathons & Leadership, Certifications, GitHub & Currently Learning, Contact)
- `/projects` — Full engineering index including flagship case studies and additional verified GitHub builds
- `/projects/yield` — Flagship case study: Cost-aware LLM routing & optimization
- `/projects/retainiq` — Machine learning case study: Customer churn prediction & retention analytics
- `/projects/smart-canteen` — Full-stack case study: Campus food ordering platform

## Content, Privacy & Customization

All personal details, projects, experience entries, skills, certifications, and links live in [`data/portfolio.ts`](./data/portfolio.ts).

- **Experience status:** Update `EXPERIENCE[0].status` (`"ongoing" | "completed"`) and `statusLabel` in `data/portfolio.ts` once the internship concludes.
- **Resume PDF:** Stored at [`public/Shriram_Sura_Resume.pdf`](./public/Shriram_Sura_Resume.pdf) (public edition without phone number).
- **Private leak test patterns:** Never commit personal phone numbers or secrets in tests. Pass comma-separated strings via `PRIVATE_REDACT_PATTERNS` or an untracked `.env.test.local` file when running `npm test`.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e
```

## Deployment (Vercel)

1. Push this repository after reviewing all personal details and public resume files.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Set `NEXT_PUBLIC_SITE_URL` to your confirmed production URL so canonical tags, Open Graph metadata, `sitemap.xml`, and `robots.txt` resolve accurately.
4. Preview deployments automatically set `robots` `noindex` when `VERCEL_ENV === "preview"`.
5. Deploy with the default Next.js build preset (`npm run build`).
