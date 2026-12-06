import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { structuredData } from '../data/seo';

export function usePageMetadata(title: string, description: string) {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = title;
    for (const [selector, content] of [
      ['meta[name="description"]', description],
      ['meta[property="og:title"]', title],
      ['meta[property="og:description"]', description],
      ['meta[name="twitter:title"]', title],
      ['meta[name="twitter:description"]', description],
    ]) document.querySelector(selector)?.setAttribute('content', content);
    const origin = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
    const site = origin ? new URL(origin).origin : undefined;
    const url = `${site ?? window.location.origin}${pathname === '/' ? '/' : pathname.replace(/\/$/, '') + '/'}`;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', url);
    const script = document.getElementById('page-structured-data');
    if (script) script.textContent = JSON.stringify(structuredData(pathname, site));
    const noindex = title.startsWith('Page not found') || title.startsWith('Project not found');
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (noindex && !robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.append(robots); }
    if (noindex) robots?.setAttribute('content', 'noindex');
    else robots?.remove();
  }, [title, description, pathname]);
}
