import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { pageMetadata } from '../data/seo';

export function usePageMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const { title, meta, canonical, structuredData } = pageMetadata(pathname);
    document.title = title;
    for (const [key, content] of Object.entries(meta)) {
      const attr = key.startsWith('og:') ? 'property' : 'name';
      const tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (content === null) {
        tag?.remove();
      } else if (tag) {
        if (tag.content !== content) tag.content = content;
      } else {
        const element = document.createElement('meta');
        element.setAttribute(attr, key);
        element.content = content;
        document.head.append(element);
      }
    }
    const link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) link?.remove();
    else {
      const element = link ?? document.createElement('link');
      element.rel = 'canonical';
      element.href = canonical;
      if (!link) document.head.append(element);
    }
    const script = document.getElementById('page-structured-data');
    if (!structuredData) script?.remove();
    else {
      const element = script ?? document.createElement('script');
      element.id = 'page-structured-data';
      element.setAttribute('type', 'application/ld+json');
      if (element.textContent !== structuredData) element.textContent = structuredData;
      if (!script) document.head.append(element);
    }
  }, [pathname]);
}
