// Lantern Lane hand-in program (Node 22, standard library only).
//
// The game itself is the static site under game/ — one self-contained
// index.html with three canvas scenes drawn twice from the same code,
// a handful of toggles flipped on the right-hand picture. This program
// is only the courier: it copies game/ and screenshots/ beside this file
// into the output directory (/output in the grader, $MAKEFUN_OUTPUT_DIR
// anywhere else) and writes dossier.json there with the vendored
// make.fun library, which is the summary the judge reads.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play the game with:
//   node serve.ts        (then open http://localhost:8080)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The platform caps the dossier is built under: the judge-facing text,
// at most four screenshots of 256 KiB each, and the game tree limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(root, 'game'), join(out, 'game'), { recursive: true });
if (existsSync(join(root, 'screenshots'))) {
  cpSync(join(root, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`Lantern Lane handed in: game/, screenshots/ and dossier.json (${dossier.length} bytes) in ${out}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`dossier refused: ${err.message}`);
  process.exitCode = 1;
}
