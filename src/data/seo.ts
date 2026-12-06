import { profile } from './profile';
import { projects } from './projects';

export const siteOrigin = profile.currentPortfolio;
export const homeTitle = 'JM Niroshan | AI Full Stack Developer Sri Lanka';
export const homeDescription = 'HICT undergraduate and AI Full Stack Developer in Sri Lanka. Explore React, Spring Boot, Flutter, digital health projects, and cloud learning. Open to software engineering internships.';

export function structuredData(path: string, origin: string = siteOrigin) {
  const normalized = path.replace(/\/$/, '') || '/';
  const project = projects.find(item => normalized === `/projects/${item.id}`);
  const personId = `${origin}/#person`;
  const person = {
    '@type': 'Person', '@id': personId, name: profile.name, jobTitle: profile.title,
    url: origin, email: `mailto:${profile.email}`, sameAs: [profile.github, profile.linkedin],
    address: { '@type': 'PostalAddress', addressCountry: 'LK' },
    knowsAbout: ['Full Stack Development', 'React', 'Spring Boot', 'Flutter', 'Digital Health', 'Healthcare Software Development', 'Cloud Computing'],
  };
  return {
    '@context': 'https://schema.org',
    '@graph': [person, project ? {
      '@type': 'CreativeWork', name: project.name, description: project.summary,
      url: `${origin}/projects/${project.id}/`, creator: { '@id': personId },
      keywords: project.stack.join(', '), ...(project.repo ? { codeRepository: project.repo, '@type': 'SoftwareSourceCode' } : {}),
    } : { '@type': 'WebSite', name: `${profile.name} — ${profile.title}`, url: `${origin}/`, description: homeDescription, author: { '@id': personId } }],
  };
}
