import { defineConfig } from 'astro/config';

const githubPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  site: githubPages ? 'https://jiwongeun.github.io' : undefined,
  base: githubPages ? '/githun.io' : '/',
  server: { host: '127.0.0.1', port: 4321 },
  trailingSlash: 'always',
  output: 'static',
  devToolbar: { enabled: false },
});
