import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { projects } from './data/projects';
import { pageMetadata } from './data/seo';

export { siteOrigin, portrait } from './data/seo';
export const routes = ['/', ...projects.map(project => `/projects/${project.id}/`), '/thank-you/', '/404'];

export function render(path: string) {
  const html = renderToString(<StaticRouter location={path}><App /></StaticRouter>);
  return { html, ...pageMetadata(path) };
}
