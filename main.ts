import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

// Package the static game exactly as it will be served. Rendering belongs to
// the separate capture step: this program never substitutes generated images.
const repository = fileURLToPath(new URL('.', import.meta.url));
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

if (destination === resolve(repository)) {
  throw new Error('Choose an output directory outside the repository root.');
}

const limits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

mkdirSync(destination, { recursive: true });
cpSync(join(repository, 'game'), join(destination, 'game'), { recursive: true });
mkdirSync(join(destination, 'screenshots'), { recursive: true });
if (existsSync(join(repository, 'screenshots'))) {
  cpSync(join(repository, 'screenshots'), join(destination, 'screenshots'), {
    recursive: true,
  });
}

try {
  const dossier = buildDossier(destination, limits);
  writeFileSync(join(destination, 'dossier.json'), dossier);
  console.log(`Hand-in ready: ${join(destination, 'dossier.json')} (${dossier.length} bytes)`);
} catch (error) {
  if (!(error instanceof DossierError)) throw error;
  console.error(`Hand-in could not be completed: ${error.message}`);
  console.error('Capture the three views in shots.json before packaging the entry.');
  process.exitCode = 1;
}
