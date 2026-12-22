# Shree Perforators website

SEO-first website for **Shree Perforators** (Jai Shree Group), Talawade, Pune: metal perforated sheets, expanded metal, laser cutting and wire mesh.

Built with Next.js 15, React 19, TypeScript and Tailwind CSS v4.

## Docs

| | |
|---|---|
| [PRD](docs/01-prd.md) | Goals, audience, scope, requirements |
| [SEO & keyword plan](docs/02-seo-keyword-plan.md) | Clusters, target pages, technical and local SEO |
| [Architecture](docs/03-architecture.md) | Stack, folders, lead flow, env vars, deploy |
| [Pages plan](docs/04-pages-plan.md) | Sitemap, templates, keyword/title/H1 per page |
| [Content sources & gaps](docs/05-content-sources.md) | Where every fact came from, what the client must supply |
| [Launch checklist](docs/06-launch-checklist.md) | Before, during and after launch |
| [Design system](docs/07-design-system.md) | Logo, colours, type, hero film, buyer tools |

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Copy `.env.example` to `.env.local` and fill in what you need.

## Editing content

- Company facts: `src/lib/site.ts`
- Products, industries, locations, guides: `src/content/*.ts` (pages, sitemap, nav and schema update automatically)
