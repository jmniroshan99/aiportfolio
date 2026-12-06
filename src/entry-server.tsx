import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { projects } from './data/projects';
import { homeTitle, homeDescription, structuredData, siteOrigin } from './data/seo';

export { siteOrigin };

export const routes = ['/', ...projects.map(project => `/projects/${project.id}`), '/thank-you', '/404'];
export function render(path: string, origin = siteOrigin) {
  const project = projects.find(item => path === `/projects/${item.id}`);
  const title = project ? `${project.name} — Case Study | JM Niroshan` : path === '/404' ? 'Page not found | JM Niroshan' : path === '/thank-you' ? 'Contact | JM Niroshan' : homeTitle;
  const description = project?.summary ?? homeDescription;
  return { html: renderToString(<StaticRouter location={path}><App /></StaticRouter>), title, description, structuredData: structuredData(path, origin) };
}
