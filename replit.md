# MOTSB2B

A premium dark-themed B2B lead generation and sales outsourcing website for MOTSB2B — a specialist outsourced commercial engine for Indian B2B companies. Powered by MOTM Technologies. Converts high-intent B2B searches into qualified consultations and pipeline assessments.

## Run & Operate

- `pnpm --filter @workspace/motsb2b run dev` — run the website (port from workflow)
- `pnpm --filter @workspace/motsb2b run typecheck` — typecheck the frontend
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 18 + Vite + Tailwind CSS + Framer Motion + wouter
- SEO: react-helmet-async, Organization JSON-LD, FAQPage JSON-LD
- Lead capture: real fetch() POST to https://studio.b2botix.ai/api/leads
- API: Express 5 (shared api-server, minimal use for this marketing site)

## Where things live

- `artifacts/motsb2b/src/pages/` — one file per page (HomePage, AboutPage, ServicesPage, IndustriesPage, WorkPage, ContactPage, InsightsPage, InsightsPostPage)
- `artifacts/motsb2b/src/components/layout/` — Navbar, Footer
- `artifacts/motsb2b/src/components/shared/` — ThemedImage, ConsultationModal, and shared UI
- `artifacts/motsb2b/src/data/` — typed content files (company.ts, images.ts, services.ts, industries.ts, insights.ts)
- `artifacts/motsb2b/src/lib/animations.ts` — shared Framer Motion variants (fadeUp, fadeIn, staggerContainer, staggerItem)
- `artifacts/motsb2b/src/styles/tokens.ts` — design token constants
- `artifacts/motsb2b/src/config/site.ts` — PROJECT_ID and site config
- `artifacts/motsb2b/image-manifest.json` — 33 image slot entries with AI generation prompts
- `artifacts/motsb2b/public/robots.txt` + `sitemap.xml` — SEO files

## Architecture decisions

- **Presentation-first, no backend**: Lead capture posts directly to https://studio.b2botix.ai/api/leads (external endpoint). No database or API routes needed.
- **Single PROJECT_ID source of truth**: `src/config/site.ts` exports `PROJECT_ID = "company-motsb2b-powered-by-motm-technolo-2"` — every form imports from here.
- **images.ts registry**: All 33 image slots mapped centrally. Dropping a real image at its path auto-resolves from fallback — zero code changes needed.
- **Dark-only theme**: No light/dark toggle. Background #050B16, accent #1F5E99 (blue), signal #0B7C86 (teal). All colors in index.css CSS custom properties, never hardcoded in components.
- **wouter for routing**: NOT React Router. Uses `{ Route, Switch, Link, useLocation, useParams }` from wouter.

## Product

- **Home**: Cycling-text hero → pain points → 13 service cards → industry marquee → 8-step process → pipeline readiness assessment (interactive, 4-step) → qualification ladder → differentiators → MIS reporting preview → insights preview → consultation CTA
- **Services** (`/services`): One detailed section per service (all 13), with what's included, who it's for, and CTA
- **Industries** (`/industries`): All 12 industries with sector-specific context, buyer roles, pain points, and CTA
- **Work** (`/work`): 3 methodology case studies (no invented metrics), qualification framework band
- **About** (`/about`): Mission, differentiators, end-to-end model, digital authority principle, positioning boundary
- **Contact** (`/contact`): Full form (all COMPANY_DATA fields), real fetch to leads endpoint
- **Insights** (`/insights`): Listing with 3 real articles; `/insights/:slug` single-post template with full ~1000-word articles

## User preferences

_Populate as needed._

## Gotchas

- All Google Fonts @import url() MUST be the first line of index.css — before @import "tailwindcss"
- Do NOT use React Router — wouter only
- Do NOT hardcode hex colors in components — use Tailwind token classes
- The `posts` array in InsightsPage.tsx must stay named exactly `posts` (load-bearing for the content pipeline)
- image-manifest.json is a JSON ARRAY at the project root (not an object)
- Verify workflows inject PORT and BASE_PATH — never hardcode them

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- See the `react-vite` skill for frontend conventions and routing
