export type ProjectId = 'govcare' | 'jmsaveit' | 'nurseflow' | 'tenuli' | 'portfolio' | 'insuredrive' | 'fihst';
export type ProjectFilter = 'all' | 'fullstack' | 'web' | 'mobile' | 'desktop' | 'health';
export interface StudySection { id: string; title: string; paragraphs?: string[]; items?: string[] }
export interface Project {
  id: ProjectId; number: string; name: string; title: string; category: string;
  summary: string; status: string; role: string; stack: string[];
  filters: ProjectFilter[]; sections: StudySection[];
  repo?: string; live?: string; download?: string; reference?: string;
}

export const filters: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'health', label: 'AI & Healthcare' },
  { id: 'web', label: 'Web Applications' },
  { id: 'mobile', label: 'Mobile Applications' },
  { id: 'desktop', label: 'Desktop Applications' },
];

export const projects: Project[] = [
  {
    id: 'govcare', number: '01', name: 'GovCare',
    title: 'Healthcare Platform with AI-Assisted Clinical Decision Support',
    category: 'FULL-STACK / DIGITAL HEALTH',
    summary: 'Connecting patient records, clinical workflows, and role-based access—with CKD decision support as a research direction.',
    status: 'Development & research', role: 'Full-stack development & workflow design',
    stack: ['React', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'REST APIs', 'FHIR R4 concepts'],
    filters: ['fullstack', 'web', 'health'], repo: 'https://github.com/jmniroshan99/govcare-ehr-system',
    sections: [
      { id: 'overview', title: 'Care is a connected workflow.', paragraphs: ['GovCare is a healthcare software project focused on patient records and hospital workflows in a Sri Lankan context. The application brings registration, visits, queues, clinical services, and role-based access into one system.', 'The public repository reviewed for this portfolio uses a React/TypeScript frontend, a Spring Boot REST API, and PostgreSQL. It is presented as development and research work; no clinical deployment or clinical validation is claimed.'] },
      { id: 'problem', title: 'The problem & the people', paragraphs: ['A patient record needs to remain connected as a person moves between registration, consultation, and supporting departments. Identifiers, permissions, and workflow state need to stay consistent across those handoffs.'], items: ['Records officers: registration, patient search, and demographic records.', 'Doctors: queues, consultation, prescriptions, and investigation requests.', 'Laboratory and pharmacy teams: department-specific workflows.', 'Administrators and patients: appropriate access to operational and personal records.'] },
      { id: 'contribution', title: 'My contribution', paragraphs: ['My CV describes development and improvement of EHR workflows, patient records, visits, queues and token handling, role-based access, and database migrations. It also describes CKD decision-support integration and FHIR R4-oriented mapping as research and development.'], items: ['Improved patient and visit workflows, including separate visit and queue identifiers.', 'Worked on collision-safe numbering and support for multiple patient tokens.', 'Structured relational data and migrations for evolving healthcare workflows.', 'Connected frontend workflows with backend APIs and permission-aware access.'] },
      { id: 'implemented', title: 'What the source supports', paragraphs: ['The reviewed repository contains patient registration and profile screens, OPD queues, clinical departmental modules, JWT authentication, role/permission structures, and Flyway migrations. The migration for multiple active patient tokens is present.', 'This is a targeted source review, not an end-to-end audit of the EHR. Features documented only in my CV are identified separately from source-verified architecture.'] },
      { id: 'architecture', title: 'A clear application boundary', paragraphs: ['React and TypeScript handle the interface. REST requests connect it to Spring Boot, with Spring Security and JWT for authenticated access. PostgreSQL stores application data; Flyway applies versioned schema migrations.', 'The repository describes server-side authorization as authoritative. Interface visibility helps users navigate; it does not replace backend access checks.'] },
      { id: 'data', title: 'Data & access control', items: ['Relational patient, visit, queue, and clinical workflow records.', 'Roles and permissions stored in PostgreSQL.', 'Authenticated API requests and permission-aware server behavior.', 'Audit and login-activity workflows in the repository.', 'No identifiable patient records are shown. The supplied administrative screenshot contains aggregate interface figures whose provenance and deployment context have not been verified.'] },
      { id: 'research', title: 'AI, CDSS & interoperability', paragraphs: ['CKD clinical decision-support integration is described in my latest CV as research and development. No trained CKD model, measured accuracy, or clinical validation is claimed.', 'FHIR R4-oriented mapping and interoperability are areas of work described in my CV. Full FHIR conformance is not asserted. Explainable AI remains a research direction, while Python and machine-learning fundamentals are ongoing learning areas.', 'Any future clinical decision-support output requires clinician interpretation. It is not autonomous diagnosis or a treatment recommendation.'] },
      { id: 'screenshots', title: 'A view of the interface', paragraphs: ['The image above is a supplied GovCare administrative dashboard capture. It shows activity cards and operational navigation. Its aggregate figures and institution labels are not verified adoption, patient-count, or deployment claims. No identifiable patient record is displayed.', 'The screenshot documents the visible interface; it does not establish backend correctness, clinical performance, or conformance.'] },
      { id: 'learning', title: 'Engineering challenges & lessons', paragraphs: ['Queue and visit identifiers need distinct responsibilities. Supporting more than one active patient token illustrates why database constraints must follow the real workflow.', 'The backend migration also makes the value of explicit API contracts, repeatable schema changes, and permission checks clear. These are design lessons; no unmeasured efficiency or clinical outcome claims are made.'] },
      { id: 'next', title: 'Planned improvements', items: ['Broaden automated coverage of patient, visit, and permission workflows.', 'Document and validate resource mappings against the intended FHIR R4 profiles.', 'Evaluate CKD models only with authorized data and an appropriate evaluation protocol.', 'Add interpretable output, limitations, and clinician review to research interfaces.'] },
    ],
  },
  {
    id: 'jmsaveit', number: '02', name: 'JMSaveIt',
    title: 'Video and Audio Downloader for Windows', category: 'FULL-STACK / WINDOWS DESKTOP',
    summary: 'Paste a link, choose a video resolution or MP3 audio, and follow the download in real time. JMSaveIt processes media on your PC without an account.',
    status: 'Windows 10 & 11 · 64-bit', role: 'Full-stack development, media processing & Windows packaging',
    stack: ['React 19', 'NestJS', 'C#', 'FFmpeg', 'TypeScript', 'Node.js 24', 'SQLite', 'WebView2', 'yt-dlp'],
    filters: ['fullstack', 'desktop'],
    sections: [
      { id: 'overview', title: 'From web app to Windows installer', paragraphs: [
        'I started JMSaveIt as a web application. For the Windows version, I wanted people to paste their first link without installing Node.js or setting up a database.',
        'I built a C# Windows Forms application that starts the NestJS backend automatically and displays the React interface in Microsoft Edge WebView2. I packaged it with Inno Setup so the user only needs to run the Windows installer.',
      ] },
      { id: 'features', title: 'Choosing what to save', items: [
        'Paste a link to inspect available formats before starting a download.',
        'Pick a video resolution and format, or extract the audio and convert it to MP3.',
        'Track progress in Current downloads and switch between light and dark themes.',
      ] },
      { id: 'architecture', title: 'How the desktop app works', paragraphs: [
        'The React and TypeScript interface calls a local NestJS REST API running on Node.js 24 with Express and RxJS. SQLite stores desktop data on the PC.',
        'The backend uses yt-dlp to find available streams and download the selection. FFprobe inspects the media and FFmpeg handles conversion.',
      ] },
      { id: 'development', title: 'Shared web and desktop code', paragraphs: [
        'I built the interface with Vite, Tailwind CSS, Radix UI and Lucide React. React Router handles navigation, TanStack Query manages API data, and React Hook Form and Zod validate input.',
        'The cloud version uses Supabase, PostgreSQL and Supabase Storage, with optional Upstash Redis. My development and deployment tools include Git, GitHub, npm, Docker, Netlify and serverless functions. I use Vitest, Playwright and ESLint for testing and code quality.',
      ] },
      { id: 'sources', title: 'Recognized links', paragraphs: [
        'JMSaveIt recognizes links from YouTube, Instagram, TikTok, Facebook, X, Reddit, Vimeo, Twitch, SoundCloud and Dailymotion.',
        'Only download content you own or have permission to download. Each platform’s restrictions determine which files and formats are available.',
      ] },
    ],
  },
  {
    id: 'nurseflow', number: '03', name: 'NurseFlow',
    title: 'Nursing Duty Rosters and Attendance', category: 'FULL-STACK / DIGITAL HEALTH',
    summary: 'Ward sisters plan monthly rosters, administrators review coverage, and nurses check shifts and request leave. QR staff IDs connect attendance to published duties.',
    status: 'Version 2.1', role: 'Full-stack development & roster workflow design',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Better Auth', 'React', 'Node.js 24', 'Netlify Database'],
    filters: ['fullstack', 'web', 'health'],
    sections: [
      { id: 'overview', title: 'Planning a month on the ward', paragraphs: [
        'I built NurseFlow around the handoff between planning a shift and recording who worked it. A ward sister can draft the monthly schedule, review gaps in coverage and submit changes. Nurses see their published duties, attendance and leave requests in their own accounts.',
        'The dashboard filters by hospital, ward and month. It shows who is on duty today, pending leave requests and rostered hours by calendar day.',
      ] },
      { id: 'rules', title: 'From draft to publication', items: [
        'Configure shift times, staffing levels, required skills, grade limits and holidays for each ward.',
        'Generate a draft, check coverage and edit assignments before submitting the roster.',
        'Require an administrator to verify the applicable rules before approval and publication. Each published assignment retains the rule version used.',
      ] },
      { id: 'attendance', title: 'QR attendance and leave', paragraphs: [
        'An administrator can issue a printable QR card or a digital ID for a staff member. A ward sister scans the code, checks the person’s name and ward, then confirms check-in or check-out against a published duty. The code identifies the staff record without granting account access.',
        'Nurses can request leave directly. Ward sisters can review requests, and staff cannot approve their own leave.',
      ] },
      { id: 'reporting', title: 'When a shift crosses midnight', paragraphs: [
        'A night shift from 7 pm on 31 December to 7 am on 1 January spans two reporting years. NurseFlow uses Sri Lanka time to count five hours in December and seven in January while keeping a single duty on the roster.',
      ] },
      { id: 'architecture', title: 'Accounts and roster data', paragraphs: [
        'I used the Next.js App Router and Better Auth with one PostgreSQL database for accounts, wards, rosters and attendance. Roles limit staff access by hospital and ward.',
        'The Windows launcher starts local PostgreSQL and applies migrations. The hosted configuration uses Netlify Database. An importer brings earlier PostgreSQL records forward and flags duties with missing shift times for review.',
      ] },
      { id: 'commands', title: 'Sinhala and English commands', paragraphs: [
        'Built-in Sinhala and English presets support roster commands without an external AI service. The command line also lets a planner preview a monthly roster or a shift replacement before confirming the draft.',
      ] },
    ],
  },
  {
    id: 'tenuli', number: '04', name: 'Tenuli Auto Care',
    title: 'Automotive Service Center & Rental Management System', category: 'FULL-STACK / BUSINESS OPERATIONS',
    summary: 'A connected workspace for workshop repairs, billing, rentals, fleet records, and day-to-day business costs.',
    status: 'Live deployment · 2026', role: 'Full-stack development & deployment',
    stack: ['React.js', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL', 'Netlify'],
    filters: ['fullstack', 'web'], repo: 'https://github.com/jmniroshan99/tenuliweb',
    sections: [
      { id: 'overview', title: 'One workspace for the whole operation', paragraphs: ['Tenuli Auto Care is a service-center and vehicle-rental management web application. The supplied CV records a live Netlify deployment in 2026, with GitHub-linked continuous deployment.', 'Its React and TypeScript interface brings workshop and rental workflows into a responsive application backed by Supabase and PostgreSQL.'] },
      { id: 'problem', title: 'The problem', paragraphs: ['Workshop jobs, customer invoices, rental bookings, fleet records, and operating costs need a connected view. Keeping them in separate records makes it harder to follow payments and understand job costs.'] },
      { id: 'solution', title: 'The solution', paragraphs: ['A shared service-center dashboard connects repairs and estimates to invoices and payments, with dedicated workflows for vehicle rentals, customer records, and shop expenses.'] },
      { id: 'contribution', title: 'My contribution', items: ['Developed the responsive service-center dashboard and repair billing workflows.', 'Built service estimates, invoice and payment management.', 'Connected rental bookings with fleet and customer records.', 'Included shop-expense and profit-tracking workflows.', 'Deployed on Netlify with GitHub-linked continuous deployment.'] },
      { id: 'features', title: 'Key features', items: ['Repair dashboard and service estimates.', 'Invoices, payment records, and customer billing.', 'Rental bookings and fleet management.', 'Customer records and shop-cost tracking.', 'Job-cost and profit views.'] },
      { id: 'architecture', title: 'Application architecture', paragraphs: ['React.js, TypeScript, and Vite form the web frontend. Supabase provides application services and PostgreSQL persistence. Netlify hosts the frontend with GitHub-linked deployment, as described in the CV.', 'This is a high-level view of the documented stack. It does not establish a production security audit or measured business outcomes.'] },
      { id: 'screenshots', title: 'Repository interface capture', paragraphs: ['The repair dashboard capture comes from this project’s public repository, under docs/verification/v1.21.0. It is explicitly marked synthetic local verification. Demonstration customer names and financial figures are test data, not production records or business results.'] },
      { id: 'next', title: 'Planned improvements', items: ['Expand automated coverage for connected billing and rental workflows.', 'Gather approved, anonymized walkthroughs from the deployed application.', 'Continue improving mobile workflows and operational reporting.'] },
    ],
  },
  {
    id: 'insuredrive', number: '05', name: 'InsureDrive', title: 'Vehicle Insurance & Fleet Management', category: 'CROSS-PLATFORM / OPERATIONS',
    summary: 'A Sri Lanka-focused platform for policy records, renewals, compliance dates, and evolving fleet workflows.',
    status: 'Project development', role: 'Application workflows & data integration',
    stack: ['Flutter Web', 'Dart', 'Supabase', 'PostgreSQL', 'RLS', 'Edge Functions'], filters: ['fullstack', 'web', 'mobile'], repo: 'https://github.com/jmniroshan99/insuranceapp',
    sections: [
      { id: 'overview', title: 'Keeping vehicle obligations in view.', paragraphs: ['InsureDrive is described in my CV as a vehicle insurance and compliance platform for administrators, insurance officers, and vehicle owners in Sri Lanka. The confirmed platform description is Flutter Web; no Android or iOS store release is claimed.'] },
      { id: 'problem', title: 'The problem & solution', paragraphs: ['Vehicle owners and administrators need to track policy renewals, documents, and compliance dates across a fleet. A role-aware application keeps those obligations connected to the relevant vehicle and policy.'] },
      { id: 'contribution', title: 'My contribution', items: ['Built role-based vehicle and policy workflows with renewal history.', 'Developed document and compliance tracking.', 'Implemented expiry monitoring and notification history.', 'Designed automated reminder and FCM architecture as a concept.'] },
      { id: 'implemented', title: 'Application work described in my CV', items: ['Role-based vehicle and policy management.', 'Renewal history and document/compliance tracking.', 'Insurance, revenue licence, emission, and fitness-expiry monitoring.', 'Database-authoritative due dates and notification history.', 'Architecture concept for automated reminders and FCM integration.'] },
      { id: 'architecture', title: 'Data & integrations', paragraphs: ['The listed stack combines Flutter Web and Dart with Supabase authentication, PostgreSQL, row-level security, and Edge Functions. Automated reminders and FCM integration are architecture concepts in the supplied CV, rather than a verified deployed notification service.', 'No live backend, delivery guarantees, or deployed reminder schedule is demonstrated by this portfolio.'] },
      { id: 'screenshots', title: 'Interface preview', paragraphs: ['The supplied InsureDrive sign-in capture illustrates the account-access interface. Visible biometric controls do not establish a released native app or verified biometric integration.'] },
      { id: 'next', title: 'Planned improvements', paragraphs: ['Planned improvements include validating the reminder architecture end to end, extending fleet workflows, and adding reliable delivery feedback. These are planned steps, not deployed capabilities claimed by this portfolio.'] },
    ],
  },
  {
    id: 'fihst', number: '06', name: 'FIHST Inventory', title: 'QR-Based Inventory Management', category: 'CROSS-PLATFORM / INVENTORY',
    summary: 'Making item identification and stock workflows more straightforward with QR-enabled interfaces.',
    status: 'Project development', role: 'Inventory workflows & debugging',
    stack: ['Flutter', 'Dart', 'QR identification', 'Responsive UI'], filters: ['mobile'],
    sections: [
      { id: 'overview', title: 'A simpler path from item to record.', paragraphs: ['FIHST Inventory Management System is a Flutter/Dart project described in my CV. Its focus is QR-based item identification and inventory workflows.'] },
      { id: 'problem', title: 'The problem & solution', paragraphs: ['Inventory users need a direct route from a physical item to its stock record. QR-based identification connects scanning with item records and inventory workflows in a responsive interface.'] },
      { id: 'features', title: 'Key features', items: ['QR-based item identification.', 'Inventory and stock-management workflows.', 'Responsive Flutter and Dart interface.', 'Improved startup and loading behavior.'] },
      { id: 'contribution', title: 'My contribution', items: ['Developed and debugged QR item-identification and stock-management workflows.', 'Resolved loading and startup issues while preserving existing functionality.', 'Worked on responsive interfaces for the inventory experience.'] },
      { id: 'learning', title: 'Practical engineering lessons', paragraphs: ['Inventory tools need clear feedback while loading, identifying items, and updating records. Debugging startup behavior reinforced the value of handling loading and failure states deliberately.', 'The portfolio does not claim a published mobile app, a specific device rollout, or measured operational outcomes.'] },
      { id: 'screenshots', title: 'Interface preview', paragraphs: ['The supplied FIHST inventory dashboard shows equipment cards and navigation for scanning, inventory, and history. Displayed counts are interface data rather than verified usage metrics. A backend architecture is not documented in the supplied CV.'] },
      { id: 'next', title: 'Planned improvements', items: ['Expand testing of QR-scanning and inventory failure states.', 'Document the data model and backend architecture.', 'Add approved walkthroughs of stock-management workflows.'] },
    ],
  },
  {
    id: 'portfolio', number: '07', name: 'AI Developer Portfolio',
    title: 'Personal Brand and Project Showcase', category: 'WEB / DESIGN ENGINEERING',
    summary: 'A considered home for my work: accessible interfaces, two complete themes, and project stories with technical substance.',
    status: 'Live portfolio - 2026', role: 'Personal portfolio & content direction',
    stack: ['React', 'TypeScript', 'Vite', 'React Router', 'CSS design tokens'], filters: ['web'],
    repo: 'https://github.com/jmniroshan99/aiportfolio', live: 'https://jmniroshanai.netlify.app',
    sections: [
      { id: 'overview', title: 'A portfolio with a clear point of view.', paragraphs: ['This portfolio builds on my existing React, TypeScript, and Vite application, connecting full-stack, mobile, cloud learning, and digital health work in one recruiter-friendly experience.', 'The existing routing, supplied project assets, theme preference, static prerendering, and contact paths are preserved. Shared components and centralized content files keep future updates straightforward.'] },
      { id: 'problem', title: 'Make the work easy to understand', paragraphs: ['A recruiter or collaborator should be able to understand my background, explore a real project, and find a practical next step without navigating a complicated interface.', 'The revised structure places project evidence alongside the design: GovCare is the lead case study, alongside Tenuli Auto Care and cross-platform project work.'] },
      { id: 'contribution', title: 'My contribution', items: ['Developed and maintained the React, TypeScript, and Vite portfolio.', 'Built responsive interfaces, accessible navigation, project case studies, and theme persistence.', 'Implemented project filtering, contact validation, and downloadable CVs.'] },
      { id: 'implemented', title: 'What changed in this edition', items: ['Typed content files for profile, skills, education, and case studies.', 'Dedicated case-study routes with project search and category filtering.', 'Complete Midnight Graphite and Porcelain Blue themes.', 'System theme preference with a persistent manual override.', 'Accessible navigation, project filters, focus states, and mobile menu.', 'Supplied CV downloads, real contact links, and an honest email handoff.', 'Page-specific metadata, canonical URLs, structured data, a sitemap, and a social sharing image.', 'Real project screenshots, an actual portfolio capture, and supplied portrait, with responsive presentation and reserved image dimensions. Currently Learning dashboard, completed certificate gallery, leadership timeline, and interactive research architecture.'] },
      { id: 'architecture', title: 'Simple by design', paragraphs: ['React components render typed content. React Router owns page navigation, while CSS tokens define both themes. The production output is static and can be hosted without a database or account system.', 'The source includes a small Node static server so the included production build can be previewed after extraction. Netlify configuration and an optional Netlify Forms mode are retained for deployment.'] },
      { id: 'screenshots', title: 'The actual portfolio interface', paragraphs: ['The image above is an actual screenshot captured from this portfolio build. It shows the desktop dark theme, personal branding, real project interfaces, and availability.'] },
      { id: 'learning', title: 'Design decisions that serve the reader', paragraphs: ['The redesign replaces percentage-based skill ratings with experience descriptions, and removes distracting typing and tilt effects. Real project screenshots and my portrait are used alongside an actual capture of this portfolio. Interface screenshots are distinguished from verified deployment outcomes.', 'The theme system responds to system changes until a manual choice is made. Reduced-motion settings, semantic sections, and keyboard access are built into the interaction model.'] },
      { id: 'next', title: 'Planned improvements', items: ['Add further approved workflow screenshots with synthetic demonstration records.', 'Add verified project outcomes and certificate links as evidence becomes available.', 'Configure and verify a hosted contact service if direct submissions are desired.'] },
    ],
  },
];
