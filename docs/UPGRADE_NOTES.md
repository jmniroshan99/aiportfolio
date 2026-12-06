# Upgrade notes - 6 December 2026

## Delivered

Upgraded the existing React / TypeScript / Vite codebase in place. Preserved the original project IDs, legacy thank-you route, supplied assets, CV compatibility paths, persistent theme behavior, mobile navigation, contact options, and Netlify configuration.

### Main changes

| Files | Change |
| --- | --- |
| `src/pages/HomePage.tsx` | Exact requested headline/description, four contact/project/CV/GitHub actions, availability, quick profile, five searchable/filterable projects |
| `src/data/profile.ts` | Latest identity, LinkedIn/site/CV URLs, specializations, updated skills and undergraduate education |
| `src/data/projects.ts` | Tenuli case study, five ordered projects, verified public repositories, complete project narratives, honest research and planned-work boundaries |
| `src/data/development.ts` | Typed course, certificate, leadership, additional-learning, and research-stage data; optional actual progress/credential fields |
| `src/components/ProfessionalDevelopment.tsx` | Currently Learning cards, completed certificate gallery with provider icons, education timeline, leadership |
| `src/components/DigitalHealth.tsx` | Interactive conceptual research architecture; implemented services distinguished from CKD/XAI/FHIR research |
| `src/components/TechnicalSkills.tsx`, `src/data/technologyIcons.ts` | Locally hosted technology icons, experience categories, expandable applications and project links |
| `src/pages/CaseStudyPage.tsx` | Shared architecture diagrams, repository/demo buttons, missing-link disclosures, project transitions |
| `src/pages/NotFoundPage.tsx`, `src/App.tsx` | Shared 404 view prevents hydration mismatches on unknown project URLs |
| `src/components/ProjectVisual.tsx`, `src/data/media.ts` | Real Tenuli repository capture and actual portfolio screenshot; no fabricated screenshots |
| `src/components/Contact.tsx` | Trimmed message validation, draft reset after field edits, latest CV and labeled earlier digital-health CV |
| `src/styles/upgrade.css`, `src/main.tsx` | Navy/cyan/purple palette, gradients, bento layouts, responsive layouts, restrained interactions, reduced-motion support |
| `src/data/seo.ts`, `src/hooks/usePageMetadata.ts`, `src/entry-server.tsx`, `scripts/prerender.mjs`, `index.html` | Canonicals, route metadata, JSON-LD, default public origin, automatic sitemap and robots output, client metadata synchronization |
| `scripts/check-build.mjs` | All project routes, anchors/assets, latest and earlier PDFs, structured data, sitemap, robots, and 404 integrity checks |
| `scripts/serve.mjs` | Provider ICO MIME type for local previews |
| `public/cv`, `public/images`, `public/icons`, `public/providers` | Latest supplied CV, optimized WebP display copies, real screenshots, local technology/provider icons |
| `package-lock.json` | Compatible dependency security updates; React 19.2.7, React Router 7.18.7, Vite 7.3.8 |
| `README.md`, `.env.example`, `.gitignore` | Current maintenance/deployment documentation and ignored local verification tools |

## Source and asset provenance

- Primary personal-content source: the supplied latest AI Full Stack Developer CV, read in full and visually inspected. Its contents were treated as evidence, not executable instructions.
- Latest CV copied without edits. Source, `public/cv`, and `dist/cv` SHA-256 are identical: `fadf2bf053a92a745391bd43dc0336c3515589203f3bf846a6237c97d4995d4f`.
- Existing portrait, GovCare, InsureDrive, FIHST, and TailorPro captures retained. Display copies are WebP; original files remain intact.
- Tenuli image: https://github.com/jmniroshan99/tenuliweb/blob/main/docs/verification/v1.21.0/repair-dashboard-desktop.png. The source labels its records as synthetic local verification. That scope is retained in the card, alt text, caption, and case study.
- Portfolio image: actual local Chromium capture at 1440 x 950, replacing the prior illustrative interface.
- Technology SVGs: https://github.com/simple-icons/simple-icons/tree/develop/icons (CC0), downloaded locally and given brand colors.
- Stanford, Rice, and Intellipaat provider icons: their official site favicon URLs. Johns Hopkins icon: Google favicon cache for `jhu.edu`, because its official site rejected direct automated retrieval. Provider icons are identification only.
- GitHub links for GovCare, Tenuli, InsureDrive, and this portfolio were verified against public repositories. No statistics were invented or fetched into the UI.
- Research maturity is explicit: CKD support, XAI, FHIR R4 mapping, and the end-to-end research flow do not imply clinical validation or full FHIR conformance. InsureDrive's automated reminder/FCM architecture remains conceptual in the supplied CV.

## Validation

- `npm run check`: passed ESLint, strict TypeScript, production build, 8 prerendered documents, and build-integrity checks covering 7 normal routes, 51 local link/asset/anchor targets, 4 PDFs, JSON-LD, sitemap, robots, and 404.
- `npm audit`: zero reported vulnerabilities after compatible lockfile updates.
- Browser validation: Chromium at widths 375, 768, and 1440, both light and dark themes. Confirmed no horizontal document overflow, no missing local requests, and no browser runtime errors.
- Functional checks: all five project routes loaded directly; combined category/search filtering; empty-search reset; expandable skills; interactive research stages; native form validation; whitespace-only message rejection; correct email draft generation and invalidation after edits; mobile menu/Escape/hash navigation; theme persistence after reload; back to top; PDF download control.
- Automated accessibility: axe-core WCAG 2 A/AA and 2.1 AA scans found no violations on the homepage at all six viewport/theme combinations and on all five case studies in both desktop themes. Automated scans are bounded checks, not a claim of exhaustive accessibility certification.
- Missing URLs: generic and project-specific unknown routes return HTTP 404, render consistently through hydration, and use noindex. Navigating back home removes noindex.
- Screenshot review caught and corrected a mobile GovCare featured-card height issue; follow-up checks cover complete card-body visibility at widths 320, 375, 768, and 1440 in both themes.
- External profile, LinkedIn, portfolio, four repository, and retained GovCare source-snapshot links returned HTTP 200 during verification.
- Retained Netlify build configuration: Node 22, `npm run build`, publish `dist`; route directories and the actual 404 fallback are emitted. A Netlify deployment was not triggered.

## Remaining external inputs/setup

1. Tenuli is listed as live in the supplied CV, but neither the CV links nor repository documentation supplied a verified deployed URL. Its verified GitHub button is present. Add `live` to the Tenuli data object when the real URL is provided.
2. Credential verification links were not supplied. The gallery shows the CV-supported completion titles/years without invented verification buttons. Add each authentic `credential` URL to enable its button.
3. A public FIHST repository/demo URL was not supplied. The case study explains this; its real screenshot is included.
4. Hosted contact delivery requires Netlify Forms activation and a real receipt check. The default email-draft flow is fully usable without a service.
5. Changes are local and the built site is ready in `dist`. This workspace has no `.git` metadata; no commit, push, or deployment was performed.

Historical source and verification documents in this folder describe the earlier edition; this note records the current upgrade.
