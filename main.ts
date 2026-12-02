// POST-X GAME — entry for the bounty "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261202-0800, $100 prize pool).
// The game in this repo is game.html, a small browser game called Star Catch,
// built from exactly one prompt. The entry video shows the prompt being typed,
// the agent writing the code, and the finished game being played.
// Play code: makefun-warren-lamb-cello.
// The entry post is live on X: https://x.com/SendyCrypto/status/2128080429328797962
//
// What this program does: it copies POST.json from the repository root to
// /output/POST.json, byte for byte, where the gate reads it. Nothing more.
// It is deterministic and makes no network calls.
// For a local run, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
