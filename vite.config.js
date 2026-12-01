import { defineConfig } from 'vite';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.wasm': 'application/wasm'
};

export default defineConfig({
  optimizeDeps: {
    entries: ['index.html', 'projects/*.html']
  },
  plugins: [
    {
      name: 'serve-apps-static-in-dev',
      configureServer(server) {
        // Serve /apps/* directly as static files so Vite's import-analysis does not
        // rewrite or fail on browser importmaps / external CDN imports inside sub-apps.
        server.middlewares.use('/apps', (req, res, next) => {
          const appsRoot = path.resolve(__dirname, 'apps');
          const cleanUrl = (req.url || '/').split('?')[0];
          let filePath = path.resolve(appsRoot, '.' + decodeURIComponent(cleanUrl));
          if (!filePath.startsWith(appsRoot)) {
            next();
            return;
          }
          if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
            filePath = path.join(filePath, 'index.html');
          }
          if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
            const ext = path.extname(filePath).toLowerCase();
            res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
            fs.createReadStream(filePath).pipe(res);
            return;
          }
          next();
        });
      }
    },
    {
      name: 'copy-static-files',
      closeBundle() {
        // Ensure submodule apps are populated in CI/hosting environments (e.g. Vercel/Netlify)
        // where git submodules may not be checked out automatically.
        const liamEntry = path.resolve(__dirname, 'apps', 'liam-one-online', 'index.html');
        if (!fs.existsSync(liamEntry)) {
          console.log('[copy-static-files] Submodule apps/liam-one-online missing, fetching...');
          try {
            execSync('git submodule update --init --recursive', { stdio: 'inherit' });
          } catch {
            // Ignore if .git is stripped in the build container
          }
          if (!fs.existsSync(liamEntry)) {
            const liamDir = path.resolve(__dirname, 'apps', 'liam-one-online');
            fs.rmSync(liamDir, { recursive: true, force: true });
            execSync('git clone --depth 1 https://github.com/felimaker/liam_game.git apps/liam-one-online', { stdio: 'inherit' });
          }
        }

        const dirsToCopy = ['cv', 'certifications', 'projects', 'apps'];
        const filesToCopy = [
          'robots.txt',
          'sitemap.xml',
          'manifest.json',
          'favicon.png',
          'developer_avatar.png',
          'avatar.jpg',
          'styles.css'
        ];

        // Helper function to recursively copy a directory
        const copyDir = (src, dest) => {
          if (!fs.existsSync(src)) return;
          fs.mkdirSync(dest, { recursive: true });
          const entries = fs.readdirSync(src, { withFileTypes: true });
          for (let entry of entries) {
            if (entry.name === '.git') continue;
            const srcPath = path.join(src, entry.name);
            const destPath = path.join(dest, entry.name);
            if (entry.isDirectory()) {
              copyDir(srcPath, destPath);
            } else {
              fs.copyFileSync(srcPath, destPath);
            }
          }
        };

        // Copy directories
        dirsToCopy.forEach(dir => {
          const srcDir = path.resolve(__dirname, dir);
          const destDir = path.resolve(__dirname, 'dist', dir);
          if (fs.existsSync(srcDir)) {
            console.log(`[copy-static-files] Copying directory: ${dir} -> dist/${dir}`);
            copyDir(srcDir, destDir);
          }
        });

        // Copy individual files
        filesToCopy.forEach(file => {
          const srcFile = path.resolve(__dirname, file);
          const destFile = path.resolve(__dirname, 'dist', file);
          if (fs.existsSync(srcFile)) {
            console.log(`[copy-static-files] Copying file: ${file} -> dist/${file}`);
            fs.copyFileSync(srcFile, destFile);
          }
        });
      }
    }
  ]
});
