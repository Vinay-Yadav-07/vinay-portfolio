# Vinay Yadav — Developer Portfolio

Personal engineering portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Motion**, and **Lucide Icons**.

## Structure

- `src/app/` — App Router pages (`/` homepage, `/projects` full library, `/projects/[slug]` case studies, `robots.ts`, `sitemap.ts`)
- `src/components/` — Modular UI sections, navigation, footer, project cards, search/filter client, and architecture diagrams
- `src/data/` — Structured data sources (`profile.ts`, `skills.ts`, `experience.ts`, `education.ts`, `projects.ts`)
- `src/lib/` — Cached GitHub repository metadata enrichment with graceful fallback
- `public/` — Resume PDF (`Vinay_Yadav_Resume.pdf`), portrait, and genuine repository screenshots

## Adding Another Project Later

To add a new project (such as your upcoming un-uploaded project), append one typed `Project` object to `projects` in `src/data/projects.ts`. It will automatically appear in:
- `/projects` (including search, category, tech, and type filters)
- `/projects/[slug]` (dynamic case study page)
- `/sitemap.xml`
- Homepage Featured Projects (if `featured: true` is set)

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Verification

```bash
npm run lint
npm run build
npm start
```
