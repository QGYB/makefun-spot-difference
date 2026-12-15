// Copies the entry payload and writes the official dossier using the kit library.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const entry = fileURLToPath(new URL('.', import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  mkdirSync(output, { recursive: true });
  for (const directory of ['game', 'screenshots']) {
    cpSync(join(entry, directory), join(output, directory), { recursive: true });
  }
  writeFileSync(join(output, 'dossier.json'), buildDossier(output, caps));
} catch (error) {
  console.error(`Could not write the make.fun dossier: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
