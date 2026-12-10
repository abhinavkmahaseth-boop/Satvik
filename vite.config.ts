import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      // Copies static root pages, assets, and SEO files into dist/ so both
      // direct GitHub Pages hosting from repo root and production builds work seamlessly.
      {
        name: 'copy-static-site-files',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }

          const filesToCopy = ['links.html', 'robots.txt', 'sitemap.xml'];
          for (const file of filesToCopy) {
            const src = path.resolve(__dirname, file);
            if (fs.existsSync(src)) {
              fs.copyFileSync(src, path.join(distDir, file));
            }
          }

          const staticAssetsDir = path.resolve(__dirname, 'assets');
          const distAssetsDir = path.join(distDir, 'assets');
          if (fs.existsSync(staticAssetsDir)) {
            fs.cpSync(staticAssetsDir, distAssetsDir, {recursive: true, force: true});
          }
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
