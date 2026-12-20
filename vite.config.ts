import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { contentPlugin } from './src/compiler/content/contentPlugin.ts';
import { contentRootFor } from './src/compiler/content/contentRoot.ts';

export default defineConfig({
  // Relative asset paths, so the site works from any folder of a static host.
  base: './',
  plugins: [
    react(),
    contentPlugin(contentRootFor(process.env.CONTENT_DIR, fileURLToPath(new URL('.', import.meta.url)))),
  ],
  publicDir: 'src/app/public',
  test: {
    environment: 'jsdom',
    setupFiles: ['tests/helpers/setupTests.ts'],
    include: ['tests/**/*.test.{ts,tsx}'],
  },
});
