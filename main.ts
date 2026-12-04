// One Emoji for Your Wallet Today - make.fun entry u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9.
//
// The entry is exactly one emoji: 🩸 (drop of blood, U+1FA78).
// Bitcoin fell 11.5% in 24h to $52,664 on 4 Dec 2026, so wallets are
// bleeding. One drop of blood says it all: the wallet is bleeding out.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const EMOJI = '🩸';
const baseDir = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(baseDir, process.env.MAKEFUN_OUTPUT_DIR ?? 'out');

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), EMOJI, 'utf8');

// Validate the written file back: exactly one emoji glyph, nothing else.
const back = readFileSync(join(outDir, 'entry.txt'), 'utf8');
if (back !== EMOJI) {
  throw new Error(`entry.txt must hold exactly one emoji, got ${JSON.stringify(back)}`);
}
console.log('wrote entry.txt (validated: one emoji)');
