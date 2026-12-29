import { media } from './media';
import { profile } from './profile';
import { projects, type Project } from './projects';

export const siteOrigin = new URL(import.meta.env.SITE_URL || profile.currentPortfolio).origin;
const homeUrl = `${siteOrigin}/`;
const siteName = `${profile.name} — Developer Portfolio`;
const homeTitle = `${profile.name} | Software Engineer in ${profile.location}`;
const identity = `${profile.name} is a Software Engineer and Full-Stack Web and Mobile Developer from ${profile.location}.`;
const homeDescription = `${identity} Explore his software projects, healthcare IT solutions, React, TypeScript, Spring Boot, Flutter and PostgreSQL experience.`;

// The source screenshot needs the same crop as the visible portrait, even without CSS.
export const portrait = {
  src: '/images/jm-niroshan-portrait.png',
  alt: media.portrait.alt,
  ...media.portrait.crop,
};
const person = {
  '@type': 'Person',
  '@id': `${homeUrl}#person`,
  name: profile.name,
  jobTitle: profile.title,
  description: identity,
  url: homeUrl,
  image: siteOrigin + portrait.src,
  email: `mailto:${profile.email}`,
  address: { '@type': 'PostalAddress', addressCountry: 'LK' },
  sameAs: [profile.github, profile.linkedin, profile.currentPortfolio],
  knowsAbout: ['Full-Stack Web Development', 'Mobile Application Development', 'React', 'TypeScript', 'Spring Boot', 'Flutter', 'PostgreSQL', 'Digital Health', 'Healthcare Software Development'],
  mainEntityOfPage: { '@id': homeUrl },
};

// Both the prerenderer and the browser insert this JSON string directly into a script.
function structuredData(url: string, project?: Project): string {
  const creator = { '@id': person['@id'] };
  const entities = project ? [{
    '@type': project.repo ? 'SoftwareSourceCode' : 'CreativeWork',
    '@id': `${url}#project`,
    name: project.name,
    description: project.summary,
    url,
    creator,
    image: siteOrigin + media[project.id].src,
    keywords: project.stack.join(', '),
    codeRepository: project.repo,
  }] : [{
    '@type': 'WebSite', '@id': `${homeUrl}#website`, url,
    name: siteName, description: homeDescription, author: creator,
  }, {
    '@type': 'ProfilePage', '@id': homeUrl, url,
    name: homeTitle, description: homeDescription,
    isPartOf: { '@id': `${homeUrl}#website` }, mainEntity: creator,
  }];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [person, ...entities] })
    .replaceAll('<', '\\u003c');
}

interface PageMetadata {
  title: string;
  meta: Record<string, string | null>;
  canonical: string | null;
  indexable: boolean;
  structuredData: string | null;
}

export function pageMetadata(path: string): PageMetadata {
  const route = path.replace(/\/+$/, '') || '/';
  const project = projects.find(item => route === `/projects/${item.id}`);
  const indexable = route === '/' || !!project;
  const thanks = route === '/thank-you';
  const url = route === '/' ? homeUrl : `${siteOrigin}${route}/`;
  const canonical = indexable || thanks ? url : null;
  let title = homeTitle;
  let description = homeDescription;
  if (project) {
    title = `${project.name} — Case Study | ${profile.name}`;
    description = project.summary;
  } else if (thanks) {
    title = `Contact | ${profile.name}`;
    description = `Contact ${profile.name} about projects and opportunities.`;
  } else if (!indexable) {
    title = `Page not found | ${profile.name}`;
    description = `Return to ${profile.name}’s developer portfolio.`;
  }
  const image = project ? media[project.id] : portrait;
  const meta = {
    description,
    robots: indexable ? null : 'noindex',
    'og:type': project ? 'article' : 'website',
    'og:site_name': siteName,
    'og:title': title,
    'og:description': description,
    'og:url': canonical,
    'og:image': siteOrigin + image.src,
    'og:image:width': String(image.width),
    'og:image:height': String(image.height),
    'og:image:alt': image.alt,
    'twitter:card': image.width > image.height ? 'summary_large_image' : 'summary',
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': siteOrigin + image.src,
    'twitter:image:alt': image.alt,
  };
  return {
    title,
    meta,
    canonical,
    indexable,
    structuredData: indexable ? structuredData(url, project) : null,
  };
}
