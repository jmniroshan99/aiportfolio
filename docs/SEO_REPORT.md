# JM Niroshan portfolio SEO review

**29 December 2026 · Local production build**

This report records the local production build before the GitHub push. The review included no deployment, Google account access or indexing submission.

## Follow-up review of metadata and encoding

The current source returned `indexable` before this review. No standalone `exable` identifier was present. The shared metadata contract now explicitly requires a boolean `indexable` and a `string | null` for the serialized JSON-LD.

`src/entry-server.tsx` and `src/hooks/usePageMetadata.ts` both call `pageMetadata()`. The server passes its result to `scripts/prerender.mjs`, which replaces the fallback title in `index.html` and inserts the serialized script. The browser hook assigns the same string to the script's text content. No consumer imports the previous standalone helper. The private `structuredData()` function serializes once and escapes literal less-than signs.

The verified configuration defect was that Vite only read `SITE_URL` from the shell. Both Vite and the production checker now also read Vite environment files. An isolated test verified file loading, shell precedence, URL normalization and rejection of unsupported schemes. The production build kept `https://jmniroshanai.netlify.app`.

The garbled characters were reproducible under Windows PowerShell's default decoding. Explicit UTF-8 decoding showed intact punctuation. A byte and text scan of 119 project and build files found no invalid UTF-8 or reported corruption patterns.

| Files changed in this review | Purpose |
| --- | --- |
| `src/data/seo.ts` | Declare the return types for metadata and JSON-LD. |
| `src/vite-env.d.ts`, `vite.config.ts`, `tsconfig.json` | Type Vite keys strictly, resolve the public origin and type-check the Vite config. |
| `scripts/check-build.mjs` | Verify the production origin, punctuation, one-pass JSON parsing, unique entity IDs and graph relationships. |
| `README.md`, `docs/SEO_REPORT.md` | Document environment precedence, PowerShell encoding and this review. |

All four requested commands passed again. Local Schema.org checks validated 143 property occurrences across eight graphs. Chromium confirmed that direct loads, prerendered HTML without JavaScript and client-side navigation agreed on all public metadata. The detailed results below include earlier layout and accessibility checks. Live HTTP observations below refer to the previous deployment.

## Identity and discoverability

- The homepage title is **JM Niroshan | Software Engineer in Sri Lanka**. Its description uses the supplied wording. The visible name and **Software Engineer | Full-Stack Web & Mobile Developer** form the H1. The original slogan remains visible with its styling. The Sri Lanka location remains beside the profile.
- The homepage connects a `ProfilePage` and `WebSite` to a single `Person` identifier at `https://jmniroshanai.netlify.app/#person`. The Person links to [GitHub](https://github.com/jmniroshan99), [LinkedIn](https://linkedin.com/in/jm-niroshan) and the [portfolio](https://jmniroshanai.netlify.app/) through `sameAs`. It includes the supplied name, job title, email, country, areas of knowledge and a link back to the profile page. No alternate name was assumed. The education section retains undergraduate status and expected completion in 2027.
- The original portrait is part of a desktop screenshot. The production build copies only the existing 355 × 355 portrait region into `dist/images/jm-niroshan-portrait.png` using the build-only dependency `pngjs`. The homepage uses this photo for the Person, Open Graph and Twitter summary card. The original screenshot, old preview artwork, project images and CV files are unchanged.
- Each case study has its own title, description, canonical, image and social metadata. Its `SoftwareSourceCode` or `CreativeWork` record references the same creator. Project links use the trailing slash served by Netlify. Case study hero images load eagerly, while project cards retain lazy loading.
- Prerendering and client navigation share one metadata function. HTML attributes are escaped and JSON-LD escapes literal less-than signs. Each route has one H1. Decorative screenshot labels no longer skip heading levels. The Tenuli caption uses a UTF-8 separator.
- The existing prerender script writes `dist/sitemap.xml` from indexable canonicals. It writes `dist/robots.txt` with `Allow: /` and the absolute sitemap URL. The thank-you page and error document have `noindex`, no profile markup and no sitemap entries. Unknown paths have no misleading canonical.

## Verification

| Check | Result |
| --- | --- |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm run build` | Passed. Vite and React prerendered 10 documents. |
| `npm run check` | Passed. Verified 117 local links, assets and fragment targets, four PDFs, metadata and crawl directives. |
| Generated HTML | Inspected `dist/index.html`, seven project pages, `dist/thank-you/index.html` and `dist/404.html`. Unique titles and descriptions, one H1 each. |
| Structured data | All eight public graphs parsed and converted to RDF locally using the [Schema.org context](https://schema.org/docs/jsonldcontext.jsonld). Checked 143 property occurrences against [Schema.org vocabulary](https://schema.org/version/latest/schemaorg-current-https.jsonld) for recognized types, properties, domains and ranges. No errors found. |
| Browser checks | Chromium verified public metadata with JavaScript disabled, after hydration and during navigation. Social image files decoded at their declared sizes. Transitions back from thank-you and error pages restored indexability. |
| Layout and interactions | Checked widths from 320 to 1440 px. No horizontal overflow. The longer title adds a second line on narrow screens. Project grid height stayed the same. Tested theme switching, filters, keyboard navigation, research controls, downloads and local email draft preparation. No email or form was sent. |
| Accessibility | Automated axe checks reported no violations in the tested WCAG A/AA rule sets on the homepage at 375, 768 and 1440 px and on each case study at 1440 px in both themes. Automated checks cover only a subset of accessibility requirements. |

The [live sitemap](https://jmniroshanai.netlify.app/sitemap.xml) and [live robots file](https://jmniroshanai.netlify.app/robots.txt) returned HTTP 200. The live sitemap matched the eight public URLs below. Each returned HTTP 200 with its own matching canonical and no detected indexing block. A missing project returned HTTP 404. These public checks reflect the previous deployment, which still uses the earlier homepage title and does not yet mark thank-you as noindex.

| Public path | Structured data alongside Person |
| --- | --- |
| `/` | ProfilePage and WebSite |
| `/projects/govcare/` | SoftwareSourceCode |
| `/projects/jmsaveit/` | CreativeWork |
| `/projects/nurseflow/` | CreativeWork |
| `/projects/tenuli/` | SoftwareSourceCode |
| `/projects/insuredrive/` | SoftwareSourceCode |
| `/projects/fihst/` | CreativeWork |
| `/projects/portfolio/` | SoftwareSourceCode |

## Files reviewed

All modified files below were inspected. Additional review covered `src/main.tsx`, `src/data/projects.ts`, `src/hooks/useTheme.ts`, the header, footer, supplied image, technical skills and professional development components, `public/robots.txt`, `public/_redirects`, the original portrait and social preview, `netlify.toml`, `nginx.conf`, `.env.example`, `tsconfig.json` and `scripts/serve.mjs`.

## Files changed

| Area | Files |
| --- | --- |
| Metadata and routing | `src/data/seo.ts`, `src/data/profile.ts`, `src/data/media.ts`, `src/entry-server.tsx`, `src/hooks/usePageMetadata.ts`, `src/App.tsx`, `index.html`, `vite.config.ts` |
| Pages and components | `src/pages/HomePage.tsx`, `src/pages/CaseStudyPage.tsx`, `src/pages/NotFoundPage.tsx`, `src/components/ProjectVisual.tsx`, `src/components/DigitalHealth.tsx`, `src/components/Contact.tsx` |
| Heading and caption styling | `src/styles/index.css`, `src/styles/media.css`, `src/styles/upgrade.css` |
| Build and checks | `scripts/prerender.mjs`, `scripts/check-build.mjs`, `package.json`, `package-lock.json`, `.tools/verify-browser.mjs` |
| Documentation | `README.md`, `docs/SEO_REPORT.md` |

## Before and after deployment

1. Confirm the supplied LinkedIn address opens your public profile while signed out. LinkedIn returned a browser challenge during verification, and the original screenshot shows a different profile slug. The requested URL was retained. GitHub returned the expected JM Niroshan profile.
2. Review the local build. After approving and deploying, confirm the new title, portrait, [robots file](https://jmniroshanai.netlify.app/robots.txt) and [sitemap](https://jmniroshanai.netlify.app/sitemap.xml) on Netlify. Keep `SITE_URL` unset or set to `https://jmniroshanai.netlify.app` for this deployment.
3. Open [Google Search Console](https://search.google.com/search-console/). Select or verify the URL-prefix property `https://jmniroshanai.netlify.app/`. In Sitemaps, submit `sitemap.xml` if it is not already listed and check the processing status.
4. Use the [Rich Results Test](https://search.google.com/test/rich-results) on the deployed homepage. Follow [Google’s profile page guidance](https://developers.google.com/search/docs/appearance/structured-data/profile-page). The local checks do not establish Google eligibility.
5. In URL Inspection, test the live homepage and representative case studies. Check the rendered page, crawl permissions and canonical selection when available. [Request indexing](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) for the homepage and priority URLs. Monitor Page indexing and Performance for the four target name searches.

Google determines crawling, indexing, snippets and rankings. Search Console coverage, search performance and field Core Web Vitals remain unverified.
