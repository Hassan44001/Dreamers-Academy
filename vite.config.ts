import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {build as esbuild} from 'esbuild';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(({command}) => {
  // Ensure production builds always bundle the production React runtime
  // even when NODE_ENV=development is set in the container environment.
  if (command === 'build' && process.env.NODE_ENV !== 'production') {
    process.env.NODE_ENV = 'production';
  }

  return {
    base: './',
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
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Produces a portable index.html with inlined CSS and classic IIFE JS
      // (plus relative ./assets images) so it runs directly from file://,
      // on GitHub Pages (/docs or Actions), and on any live static server.
      {
        name: 'build-portable-html',
        apply: 'build',
        async closeBundle(error?: Error): Promise<void> {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const htmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(htmlPath)) {
            return;
          }

          let html = fs.readFileSync(htmlPath, 'utf8');

          // Inline linked local stylesheets so file:// never hits CORS issues.
          const cssLinks = [
            ...html.matchAll(
              /<link\s+[^>]*rel="stylesheet"[^>]*href="(\.\/assets\/[^"]+\.css)"[^>]*>/gi
            ),
          ];
          for (const match of cssLinks) {
            const relPath = match[1].replace(/^\.\//, '');
            const cssFile = path.join(distDir, relPath);
            if (fs.existsSync(cssFile)) {
              const css = fs.readFileSync(cssFile, 'utf8');
              html = html.replace(match[0], () => `<style>${css}</style>`);
              fs.rmSync(cssFile, {force: true});
            }
          }

          // Remove modulepreload hints that fail under file://.
          html = html.replace(/<link\s+[^>]*rel="modulepreload"[^>]*>\s*/gi, '');

          // Remove source-root fallback guard from built output.
          html = html.replace(/<script data-portable-fallback>[\s\S]*?<\/script>\s*/gi, '');

          // Bundle entry module script into a classic IIFE and inline before </body>.
          const scriptMatches = [
            ...html.matchAll(
              /<script\s+[^>]*type="module"[^>]*src="(\.\/assets\/[^"]+\.js)"[^>]*><\/script>/gi
            ),
          ];
          for (const match of scriptMatches) {
            const relPath = match[1].replace(/^\.\//, '');
            const jsFile = path.join(distDir, relPath);
            if (fs.existsSync(jsFile)) {
              let rawJs = fs.readFileSync(jsFile, 'utf8');

              // Rewrite Vite 8 / Rolldown asset URL expressions (supports ", ', and ` quotes!)
              // so inlined scripts resolve relative images inside ./assets/.
              rawJs = rawJs.replace(
                /new\s+URL\(\s*(["'`])([^"'`]+)\1\s*,\s*import\.meta\.url\s*\)\.href/g,
                (_full, _quote: string, assetName: string) => {
                  const normalized = assetName.replace(/^\.?\//, '');
                  return JSON.stringify(`./assets/${normalized}`);
                }
              );
              rawJs = rawJs.replace(/import\.meta\.url/g, 'window.location.href');
              fs.writeFileSync(jsFile, rawJs, 'utf8');

              const bundled = await esbuild({
                entryPoints: [jsFile],
                bundle: true,
                format: 'iife',
                minify: true,
                write: false,
                target: ['es2020'],
              });
              const safeJs = bundled.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
              html = html.replace(match[0], '');
              html = html.replace('</body>', () => `<script>${safeJs}</script>\n  </body>`);
              fs.rmSync(jsFile, {force: true});
            }
          }

          fs.writeFileSync(htmlPath, html, 'utf8');
          fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8');

          // Mirror standalone output to docs/ for zero-config GitHub Pages & direct browser opening.
          const docsDir = path.resolve(__dirname, 'docs');
          fs.rmSync(docsDir, {recursive: true, force: true});
          fs.mkdirSync(docsDir, {recursive: true});
          fs.copyFileSync(htmlPath, path.join(docsDir, 'index.html'));
          fs.writeFileSync(path.join(docsDir, '.nojekyll'), '', 'utf8');

          const distAssets = path.join(distDir, 'assets');
          if (fs.existsSync(distAssets)) {
            fs.cpSync(distAssets, path.join(docsDir, 'assets'), {recursive: true, force: true});
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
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
