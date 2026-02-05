import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const assetsDir = path.join(__dirname, 'src', 'assets');

fs.readdir(assetsDir, (err, files) => {
  if (err) {
    console.error('Error reading assets directory:', err);
    return;
  }

  files.forEach(file => {
    if (path.extname(file).toLowerCase() === '.jfif') {
      const inputPath = path.join(assetsDir, file);
      const outputPath = path.join(assetsDir, path.basename(file, '.jfif') + '.webp');

      sharp(inputPath)
        .webp()
        .toFile(outputPath, (err, info) => {
          if (err) {
            console.error(`Error converting ${file}:`, err);
          } else {
            console.log(`Converted ${file} to .webp`);
          }
        });
    }
  });
});