// The World in One Day — Sunday 6 December 2026.
// News-image entry (Node 22, standard library only).
// The front page is drawn once and shipped beside this file as entry.png;
// this program only copies those bytes to /output/entry.png, so both runs
// of the grader write exactly the same file. The shipped image is
// 1024x1024 PNG, ~119 KB — inside the gate's 1 MiB and 1024x1024 caps.
// Sunday 6 December 2026: hero Nidal Hasan firing-squad execution, plus
// five stories (China tunnel fire, Reko Diq, Saudi/Houthi, MI6, TSMC).
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
