import { Link } from 'react-router-dom';
import { usePageMetadata } from '../hooks/usePageMetadata';

export default function NotFoundPage() {
  usePageMetadata('Page not found | JM Niroshan', 'Return to JM Niroshan’s developer portfolio.');
  return <main id="main-content" tabIndex={-1} className="container missing-page"><span className="eyebrow">404 / PAGE NOT FOUND</span><h1>This page took<br/>a different route.</h1><p>Explore the projects or head back to the portfolio.</p><Link className="button primary" to="/">Back to home →</Link></main>;
}
