import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Publish only the canonical origin. An empty override uses the portfolio in profile.ts.
  const override = loadEnv(mode, process.cwd(), 'SITE_URL').SITE_URL?.trim();
  const site = override ? new URL(override) : null;
  if (site && !['https:', 'http:'].includes(site.protocol)) {
    throw new Error('SITE_URL must be an HTTP or HTTPS URL.');
  }
  return {
    plugins: [react()],
    define: { 'import.meta.env.SITE_URL': JSON.stringify(site?.origin ?? '') },
    server: { host: '0.0.0.0', allowedHosts: ['terminal.local'] },
    build: { sourcemap: false },
  };
});
