import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// ============================================================================
// GITHUB PAGES BASE PATH CONFIGURATION — EDIT ONLY `REPO_NAME` BELOW IF NEEDED
// ============================================================================
// • If your GitHub repository is named "avishek-pal-portfolio", your site URL
//   will be: https://YOUR-USERNAME.github.io/avishek-pal-portfolio/
//   Keep REPO_NAME = 'avishek-pal-portfolio'
// • If you name your repository something else (e.g. "my-portfolio"),
//   change REPO_NAME to 'my-portfolio'.
// • If you deploy to a root user site (YOUR-USERNAME.github.io),
//   set REPO_NAME = '' (empty string) so the base path becomes '/'.
// ============================================================================
const REPO_NAME = 'avishek-pal-portfolio';

function resolveBasePath() {
  if (process.env.VITE_BASE_PATH) {
    const raw = process.env.VITE_BASE_PATH.trim();
    if (!raw || raw === '/') return '/';
    return `/${raw.replace(/^\/+|\/+$/g, '')}/`;
  }

  const cleanRepo = REPO_NAME.replace(/^\/+|\/+$/g, '');
  return cleanRepo ? `/${cleanRepo}/` : '/';
}

const basePath = resolveBasePath();

// Convenience plugin for local dev/preview: if someone opens http://localhost:5173/
// directly without the /avishek-pal-portfolio/ suffix, redirect automatically.
function rootRedirectPlugin(targetBase) {
  return {
    name: 'root-to-base-redirect',
    configureServer(server) {
      if (targetBase === '/') return;
      server.middlewares.use((req, res, next) => {
        if (req.url === '/' || req.url === '/index.html') {
          res.writeHead(302, { Location: targetBase });
          res.end();
          return;
        }
        next();
      });
    },
    configurePreviewServer(server) {
      if (targetBase === '/') return;
      server.middlewares.use((req, res, next) => {
        if (req.url === '/' || req.url === '/index.html') {
          res.writeHead(302, { Location: targetBase });
          res.end();
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  base: basePath,
  plugins: [react(), rootRedirectPlugin(basePath)],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 750,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'three-core': ['three'],
          'r3f-vendor': ['@react-three/fiber', '@react-three/drei'],
          'motion-vendor': ['gsap'],
        },
      },
    },
  },
});
