// barrelsby emits extensionless specifiers, which Node ESM (and `moduleResolution: nodenext`) rejects.
// This appends `.js` to every relative re-export in the generated barrel files.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const config = JSON.parse(readFileSync('barrelsby.config.json', 'utf8'));
const directories = [config.directory].flat();
const barrelName = `${config.name ?? 'index'}.ts`;

for (const directory of directories) {
  for (const entry of readdirSync(directory, {
    recursive: true,
    withFileTypes: true,
  })) {
    if (!entry.isFile() || entry.name !== barrelName) continue;
    const file = join(entry.parentPath, entry.name);
    const source = readFileSync(file, 'utf8');
    const updated = source.replace(
      /(from\s+['"])(\.{1,2}\/[^'"]+?)(?<!\.js)(['"])/g,
      '$1$2.js$3',
    );
    if (updated !== source) writeFileSync(file, updated);
  }
}
