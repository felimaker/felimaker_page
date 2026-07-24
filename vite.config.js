import { defineConfig } from 'vite';
import fs from 'fs';
import path from 'path';

export default defineConfig({
  plugins: [
    {
      name: 'copy-static-files',
      closeBundle() {
        const dirsToCopy = ['cv', 'certifications', 'projects'];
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
