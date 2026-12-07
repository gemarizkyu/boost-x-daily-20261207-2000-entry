// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261207-2000, program/v1, Node 22, standard library only).
//
// The entry itself is the four X posts listed in POSTS.json at this
// repository's root: each one quotes a different one of make.fun's newest
// posts on x.com/makefunai, from the single public account @Breecilla, in
// its own words, carrying @makefunai and the entrant's play code, with the
// same account liking each make.fun post it answers.
//
// This program does the one job the grader asks of it: it copies POSTS.json
// from the repository into the output directory, byte for byte, and exits 0.
// It makes no network calls, reads nothing outside this repository, uses no
// wall clock and no randomness, so two runs write the same bytes.
//
// Local run (from the repository root):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// The command prints nothing on success and exits 0.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
