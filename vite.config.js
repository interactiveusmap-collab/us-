import { defineConfig } from 'vite';

export default defineConfig({
  // No special config needed for local dev unless we want to handle deep links
  // Vite handles SPA by default if configured correctly, but here we are fetching
  // HTML files that exist on disk.
  server: {
    historyApiFallback: true, // Redirect all 404s to index.html for the router to handle
  }
});
