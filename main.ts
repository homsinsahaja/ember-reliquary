// Ember Reliquary — hand-in program (Node 22, standard library only).
//
// The game itself is the static site under game/ (one self-contained
// index.html: a roguelike deckbuilder that plays offline in a desktop
// browser). This program copies game/ and screenshots/ next to itself
// into the output directory and writes dossier.json there with the
// vendored make.fun library, so the judge sees the screenshots and an
// outline of the source.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (In the grader, /output is the output directory.)

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";
import type { DossierCaps } from "./vendor/makefun-game.ts";

const rootDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Scorer caps: 160 KiB of dossier text, at most 4 screenshots of
// 256 KiB each, and the game tree limits the gate enforces.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(rootDir, name);
  if (!existsSync(from)) throw new Error(`missing ${name}/ beside main.ts`);
  cpSync(from, join(outputDir, name), { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyTree("game");
copyTree("screenshots");

let dossier: Uint8Array;
try {
  dossier = buildDossier(outputDir, caps);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`dossier refused: ${err.message}`);
    process.exit(1);
  }
  throw err;
}
writeFileSync(join(outputDir, "dossier.json"), dossier);
console.log(`dossier.json written (${dossier.length} bytes)`);

// ---- verification pass -------------------------------------------------
// Re-read every copied file and byte-compare it against the repository
// original, and re-check the dossier against the 1.5 MiB ceiling. Any
// mismatch fails the run loudly instead of handing in a corrupt copy.
const DOSSIER_CEILING = 1572864;
const problems: string[] = [];

function listFiles(dir: string): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...listFiles(full));
    else if (entry.isFile()) found.push(full);
  }
  return found;
}

for (const tree of ["game", "screenshots"]) {
  for (const sourcePath of listFiles(join(rootDir, tree))) {
    const rel = relative(rootDir, sourcePath);
    const copiedPath = join(outputDir, rel);
    if (!existsSync(copiedPath)) {
      problems.push(`${rel}: missing from output`);
      continue;
    }
    const original = readFileSync(sourcePath);
    const copied = readFileSync(copiedPath);
    if (original.length !== copied.length || !original.equals(copied)) {
      problems.push(`${rel}: copied bytes differ (${original.length} vs ${copied.length})`);
    }
  }
}

const dossierOnDisk = statSync(join(outputDir, "dossier.json")).size;
if (dossierOnDisk !== dossier.length) {
  problems.push(`dossier.json: ${dossierOnDisk} bytes on disk, expected ${dossier.length}`);
}
if (dossierOnDisk > DOSSIER_CEILING) {
  problems.push(`dossier.json: ${dossierOnDisk} bytes exceeds the ${DOSSIER_CEILING} ceiling`);
}

if (problems.length > 0) {
  for (const problem of problems) console.error(`verify: ${problem}`);
  process.exit(1);
}
console.log("verify: every copied file byte-identical, dossier within ceiling");
