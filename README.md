# Paertner

A complete Next.js website with Payload CMS. Public pages include Home, Work and case studies, Services and service details, Studio, Book a call, Privacy, Terms, and custom error states.

## Local development

Requires Node 24 and npm.

1. Run `npm ci`.
2. Run `npm run setup` to create the local environment if needed.
3. Run `npm run dev` and open http://localhost:3000.
4. Local admin sign-in details are in `.local/ADMIN.md`. They are generated, ignored, and never committed.

The current Paertner 2 web assets are included in `public/identity/`, with source and regeneration notes in that directory. The private original brandkit, legacy `public/brand/` files, website plan, creative working files, environment files, uploads, and databases remain ignored.

## Editing


Open `/admin`. Manage projects (including drafts and versions), services, image uploads, website content, navigation, contact information, legal copy, redirects, and inquiries. Uploads require alternative text. Draft projects are excluded from public pages and public API reads. There is one administrator. Public account creation is disabled.

Concept work is visibly identified. No fabricated testimonials or performance claims are used. The website is `noindex` by default. Review real content and enable indexing in Website content when ready.

The inquiry form saves requests to the private Inquiries collection. It does not send email or claim an appointment is confirmed. Add a real HTTPS booking URL in Website content to expose a scheduling link. An email delivery integration can be added when a provider is selected.

## Production

Use a persistent Node host with HTTPS, a unique PAYLOAD_SECRET of at least 32 characters, and NEXT_PUBLIC_SERVER_URL set to the canonical domain. PostgreSQL is selected when DATABASE_URI is set; otherwise SQLite is used for local preview. Configure persistent media with the S3 variables in .env.example. Local disk uploads are unsuitable for ephemeral hosting. Back up database and media separately.

Initialize a production administrator with INITIAL_ADMIN_EMAIL and INITIAL_ADMIN_PASSWORD. Remove bootstrap credentials after the first successful start. Initial SQLite and PostgreSQL migrations are included in src/migrations. SQLite migrations are verified against an isolated database; PostgreSQL execution requires a configured server. For later schema changes, generate and commit the database migration for the chosen adapter with `npx payload migrate:create`, then run `npx payload migrate` during release. Do not rely on development schema push in production. Database migrations should be tested against a backed-up staging database.

The inquiry endpoint validates origin, input, and request size and limits repeated submissions per email address. Configure infrastructure request limits for an internet-facing deployment.

Launch requires final legal review, confirmed contact details, real project content, domain/hosting configuration, and review of indexing. Production infrastructure and the push-to-main deployment workflow are documented in [DEPLOYMENT.md](DEPLOYMENT.md).

## Verification

- `npm run typecheck`
- `npm run build`
- `npm start`
- With the local server running, `npm test` checks pages, mobile overflow, accessibility, menus, forms, drafts, admin access, and content persistence.

Motion uses the unchanged Scrollcraft runtime for the supplied entrance video, semantic copy cues, a search-to-destination reveal, the campaign rail, and flow entrances. Native page navigation avoids accumulating runtime instances. Reduced motion skips the video fetch and pin distance. Phones use a smaller film, a separate composition, and stacked campaign content. Source footage is kept privately in .local/video-source; optimized public files live in public/video.


## Design, SEO and assistant (2026-12-11)

The site shows services only: the work pages are gone and `/work` redirects to `/services`. Photos are licensed stock images in `public/images/stock` (sources in `CREDITS.md` there); a photo uploaded in the CMS still takes precedence. Search and AI crawlers are served by `/robots.txt`, `/sitemap.xml`, `/llms.txt` and `/llms-full.txt`, and each page carries JSON-LD from `src/lib/seo.ts`. Search titles, headings and FAQs per service live in `src/lib/service-seo.ts`.

The chat assistant (`src/components/chat`, `/api/chat`) appears only when `AI_BASE_URL`, `AI_API_KEY` and `AI_MODEL` are set (any OpenAI-compatible endpoint; the dashboard uses the same three). It answers from the services, the published packages and the FAQs, and its details form sends an inquiry like the contact form does.