import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dir = path.join(__dirname, 'src', 'components', 'dashboard');

fs.readdirSync(dir).forEach(file => {
  if (file.endsWith('.jsx')) {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;
    if (content.includes('font-black')) {
      content = content.replace(/font-black/g, 'font-bold');
      changed = true;
    }
    if (content.includes('font-extrabold')) {
      content = content.replace(/font-extrabold/g, 'font-bold');
      changed = true;
    }
    if (changed) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated ${file}`);
    }
  }
});
console.log('Done replacing fonts.');
