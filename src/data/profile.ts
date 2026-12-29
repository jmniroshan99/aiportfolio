export const profile = {
  name: 'JM Niroshan',
  title: 'Software Engineer | Full-Stack Web & Mobile Developer',
  location: 'Sri Lanka',
  email: 'jmniroshan99@gmail.com',
  phone: '+94 71 188 6467',
  telephone: '+94711886467',
  github: 'https://github.com/jmniroshan99',
  linkedin: 'https://linkedin.com/in/jm-niroshan',
  currentPortfolio: 'https://jmniroshanai.netlify.app',
  cv: '/cv/JM_Niroshan_AI_Full_Stack_Developer_CV.pdf',
  healthCv: '/cv/JM_Niroshan_Digital_Health_CV.pdf',
  softwareCv: '/cv/JM_Niroshan_Software_Developer_CV.pdf',
  intro: 'I am a Health Information and Communication Technology undergraduate passionate about building modern web applications, mobile solutions, AI-assisted healthcare systems and cloud-powered digital experiences.',
  availability: 'Open to internships and entry-level software development opportunities.',
  specializations: ['Full Stack Development', 'Digital Health', 'Mobile Application Development', 'AI', 'Cloud Computing'],
} as const;

export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Tech skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'learning', label: 'Learning' },
  { id: 'research', label: 'Research' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
] as const;

export const skillLevels = {
  project: { label: 'Project experience', description: 'Used in projects featured here or in my CV.' },
  foundation: { label: 'Foundational knowledge', description: 'Part of my toolkit, with practical depth still developing.' },
  learning: { label: 'Research & ongoing learning', description: 'Topics I am exploring and developing further.' },
} as const;

export type SkillLevel = keyof typeof skillLevels;
export interface SkillGroup {
  name: string;
  icon: 'web' | 'api' | 'mobile' | 'database' | 'ai' | 'tools';
  featured?: boolean;
  description: string;
  sets: { level: SkillLevel; skills: string[] }[];
  applications: string[];
  projects?: { label: string; href: string }[];
}

export const skillGroups: SkillGroup[] = [
  {
    name: 'Frontend development', icon: 'web', featured: true,
    description: 'Responsive web applications built around reusable components, clear navigation, and practical user workflows.',
    sets: [{ level: 'project', skills: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Vite', 'HTML5', 'CSS3', 'Responsive UI'] }],
    applications: ['Reusable components, responsive layouts, and accessible navigation.', 'Form validation, theme systems, and API-connected dashboards.'],
    projects: [{ label: 'GovCare', href: '/projects/govcare/' }, { label: 'NurseFlow', href: '/projects/nurseflow/' }, { label: 'This portfolio', href: '/projects/portfolio/' }],
  },
  {
    name: 'Mobile & cross-platform', icon: 'mobile', featured: true,
    description: 'Flutter and Dart project work across responsive interfaces, inventory workflows, and Flutter Web applications.',
    sets: [
      { level: 'project', skills: ['Flutter', 'Dart', 'Flutter Web', 'Responsive cross-platform UI', 'QR scanning'] },
      { level: 'foundation', skills: ['Kotlin'] },
    ],
    applications: ['QR-based item identification and inventory interfaces.', 'Loading/startup debugging and vehicle-policy workflows.'],
    projects: [{ label: 'InsureDrive', href: '/projects/insuredrive/' }, { label: 'FIHST Inventory', href: '/projects/fihst/' }],
  },
  {
    name: 'Backend & API development', icon: 'api',
    description: 'Connecting application interfaces to server-side logic, authenticated APIs, and workflow operations.',
    sets: [{ level: 'project', skills: ['Java', 'Spring Boot', 'Node.js', 'NestJS', 'PHP', 'REST APIs', 'API integration', 'Supabase Edge Functions'] }],
    applications: ['Frontend-to-backend integration and role-aware application workflows.', 'Patient, visit, queue, vehicle, and policy operations.', 'Starting a local NestJS API from a C# Windows desktop app.'],
    projects: [{ label: 'GovCare', href: '/projects/govcare/' }, { label: 'InsureDrive', href: '/projects/insuredrive/' }, { label: 'JMSaveIt', href: '/projects/jmsaveit/' }],
  },
  {
    name: 'Databases & secure access', icon: 'database',
    description: 'Relational data, authentication, file storage, and permissions that follow the application workflow.',
    sets: [{ level: 'project', skills: ['PostgreSQL', 'SQLite', 'SQL', 'Better Auth', 'Supabase Auth', 'Supabase Storage', 'Row-level security (RLS)', 'Role-based access (RBAC)', 'Schema migrations'] }],
    applications: ['Relational schema changes, access rules, and document workflows.', 'Separate visit/queue identifiers and support for multiple patient tokens.'],
    projects: [{ label: 'GovCare', href: '/projects/govcare/' }, { label: 'InsureDrive', href: '/projects/insuredrive/' }],
  },
  {
    name: 'AI integration & digital health', icon: 'ai',
    description: 'Connecting my healthcare background with AI fundamentals and responsible clinical-support research.',
    sets: [
      { level: 'foundation', skills: ['EHR & CDSS workflows', 'FHIR R4 concepts', 'Healthcare data privacy'] },
      { level: 'learning', skills: ['Python', 'Machine learning fundamentals', 'Explainable AI research', 'CKD decision-support integration', 'FHIR R4 mapping'] },
    ],
    applications: ['Exploring clinician-support workflows and healthcare data interoperability.', 'Keeping research, implementation, and validation limits clear.'],
    projects: [{ label: 'GovCare research scope', href: '/projects/govcare/#research' }, { label: 'NurseFlow', href: '/projects/nurseflow/' }],
  },
  {
    name: 'Cloud & DevOps', icon: 'tools',
    description: 'A practical workflow for version control, API testing, debugging, and repeatable development.',
    sets: [
      { level: 'project', skills: ['Git', 'GitHub', 'Netlify', 'Postman', 'npm', 'Flutter tooling', 'Debugging'] },
      { level: 'foundation', skills: ['Docker basics', 'Notification architecture (FCM)'] },
      { level: 'learning', skills: ['Google Kubernetes Engine', 'AWS'] },
    ],
    applications: ['API checks, Git-based changes, and systematic debugging.', 'Build verification and diagnosing startup or loading issues.'],
    projects: [{ label: 'This portfolio', href: '/projects/portfolio/' }, { label: 'FIHST Inventory', href: '/projects/fihst/' }],
  },
];

export const education = {
  period: '2023 — 2027',
  title: 'Bachelor of Health Science Honours in Health Information and Communication Technology',
  institution: 'Gampaha Wickramarachchi University of Indigenous Medicine',
  status: 'Undergraduate · Expected completion 2027',
};

