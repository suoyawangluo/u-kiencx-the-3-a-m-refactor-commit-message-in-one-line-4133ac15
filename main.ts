// The 3 A.M. Refactor Commit Message, in One Line
// Writes one fixed commit-message sentence to entry.txt in
// $MAKEFUN_OUTPUT_DIR (fallback /output). Deterministic: same bytes
// on every run, no network, Node standard library only.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const TEXT =
  'refactor (unrequested, 03:07): renamed the haunted module, unified its ghosts behind one interface, with the haunting fully backwards-compatible.';

const outPath = join(OUTPUT_DIR, 'entry.txt');
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(outPath, TEXT);
const written = readFileSync(outPath);
if (!written.equals(Buffer.from(TEXT, 'utf8'))) {
  throw new Error('verification failed: entry.txt bytes differ from expected TEXT');
}
