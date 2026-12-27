# JM Niroshan - AI Full Stack Developer Portfolio

An upgrade of the existing React, TypeScript, and Vite portfolio. It includes seven project case studies, searchable project filters, persistent dark/light themes, a learning dashboard, completed certifications, digital-health research, leadership, and the latest supplied CV.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Production preview:

```sh
npm run check
npm start
```

Open http://localhost:4173. The included Windows and macOS/Linux launchers still serve `dist` without requiring npm dependencies. Opening `dist/index.html` with a file URL is unsupported.

## Edit content

| File | Contents |
| --- | --- |
| `src/data/profile.ts` | Identity, contact links, CV paths, skills, education, navigation |
| `src/data/projects.ts` | Projects, stacks, statuses, verified repository/demo URLs, case studies |
| `src/data/development.ts` | Courses, completed certifications, leadership, research architecture |
| `src/data/media.ts` | Real screenshots, portrait, alt text, presentation crops |
| `src/data/technologyIcons.ts` | Locally hosted technology icon mappings |
| `src/data/seo.ts` | Default site origin, search metadata, JSON-LD |
| `src/styles/upgrade.css` | Upgrade layouts, bento cards, interactions, responsive overrides |

Add courses and certificates through `development.ts`; their UI is shared. Only supply `progress` when actual progress is known. Supply `credential` only for an authentic verification URL. Changing a course to `Completed` updates its displayed status; move the finished course into `certifications` when promoting it to the completed gallery.

Each project has overview, problem/solution, contributions, features, stack, status, screenshots, and planned improvements. Architecture is visualized where documented. Missing repository/demo links are disclosed rather than fabricated. Add verified `repo` and `live` values in `projects.ts` to enable their buttons.

Routes: `/`, `/projects/govcare/`, `/projects/jmsaveit/`, `/projects/nurseflow/`, `/projects/tenuli/`, `/projects/insuredrive/`, `/projects/fihst/`, `/projects/portfolio/`, `/thank-you/`. Unknown pages return a prerendered 404 document.

## CV and assets

The primary download is `public/cv/JM_Niroshan_AI_Full_Stack_Developer_CV.pdf`, copied byte-for-byte from the latest supplied PDF. Earlier CVs remain available for compatibility; the earlier digital-health edition is explicitly labeled.

Original project images are preserved. Display copies use WebP to reduce payload. The Tenuli screenshot comes from the public project's verification directory and contains explicitly labeled synthetic test data. The portfolio screenshot is an actual local browser capture. Provider icons identify course providers, not endorsement or credential verification. Asset sources and scope are recorded in `docs/UPGRADE_NOTES.md`.

Manrope is self-hosted; see `docs/Manrope-OFL.txt`. Technology icons are from Simple Icons (CC0). There are no runtime requests for fonts, icons, GitHub statistics, or credentials.

## Contact behavior

The default validates an email enquiry and prepares a draft. The visitor reviews it and uses their own email app to send it. No message is silently sent and no delivery is claimed.

Optional Netlify Forms support is preserved. Enable form detection on Netlify, set `VITE_CONTACT_MODE=netlify`, rebuild, and verify a real test submission in the Netlify dashboard before relying on it. The local preview server does not accept submissions. The hidden HTML form supports Netlify's build-time detection. Never put private credentials into `VITE_*` variables, which are public browser configuration.

## Deploy to Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- Node: 22.12 or newer; the retained configuration selects Node 22.
- Site origin defaults to `https://jmniroshanai.netlify.app`. Set `SITE_URL` to override it for another domain.

The build prerenders every route with page-specific titles/descriptions, canonical URLs, Open Graph metadata, and JSON-LD. It always generates `sitemap.xml` and a robots sitemap reference. Known directories are served directly by Netlify; the retained catch-all returns `404.html` with HTTP 404. React Router handles internal navigation.

`npm run check` runs ESLint, strict TypeScript, the production build, prerendering, and local link/asset/anchor/PDF/metadata checks. `docs/UPGRADE_NOTES.md` records browser validation and remaining external setup. Deployment and push operations are separate from these local source changes.
