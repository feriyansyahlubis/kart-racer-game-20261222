// Ember Isle Karts — make.fun entry builder.
// Copies game/ and screenshots/ into /output, then writes /output/dossier.json
// via the vendored kit. Node 22, no build step, no dependencies.
// Deterministic: sorted copy order, no timestamps — two runs are byte-identical.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = '/output';

// Clear the contents of /output but never remove the directory itself.
mkdirSync(out, { recursive: true });
for (const entry of readdirSync(out).sort()) {
  rmSync(join(out, entry), { recursive: true, force: true });
}

for (const dir of ['game', 'screenshots']) {
  const src = join(here, dir);
  if (!existsSync(src)) throw new Error(`missing ${dir}/ next to main.ts`);
  cpSync(src, join(out, dir), { recursive: true });
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`dossier.json written (${dossier.length} bytes)`);
