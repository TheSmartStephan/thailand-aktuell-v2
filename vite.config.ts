import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const rootDir = import.meta.dirname;
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
          // Copy static /img folder, /ausgaben archive, shared-media.js, and standalone thailand-aktuell-*.html editions
          const imgDir = path.resolve(rootDir, 'img');
          if (fs.existsSync(distDir) && fs.existsSync(imgDir)) {
            fs.cpSync(imgDir, path.resolve(distDir, 'img'), { recursive: true, force: true });
          }
          const archiveDir = path.resolve(rootDir, 'ausgaben');
          if (fs.existsSync(distDir) && fs.existsSync(archiveDir)) {
            fs.cpSync(archiveDir, path.resolve(distDir, 'ausgaben'), { recursive: true, force: true });
          }
          const staticFiles = [
            'shared-media.js',
            'thailand-aktuell-de.html',
            'thailand-aktuell-th.html',
            'thailand-aktuell-en.html',
            'thailand-aktuell-ru.html',
            'thailand-aktuell-zh.html',
            'thailand-aktuell-fr.html',
            'thailand-aktuell-es.html',
            'thailand-aktuell-it.html',
          ];
          for (const file of staticFiles) {
            const srcFile = path.resolve(rootDir, file);
            if (fs.existsSync(distDir) && fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, path.resolve(distDir, file));
            }
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(import.meta.dirname, 'index.html'),
          de: path.resolve(import.meta.dirname, 'de.html'),
          th: path.resolve(import.meta.dirname, 'th.html'),
          en: path.resolve(import.meta.dirname, 'en.html'),
          ru: path.resolve(import.meta.dirname, 'ru.html'),
          zh: path.resolve(import.meta.dirname, 'zh.html'),
          fr: path.resolve(import.meta.dirname, 'fr.html'),
          es: path.resolve(import.meta.dirname, 'es.html'),
          it: path.resolve(import.meta.dirname, 'it.html'),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
