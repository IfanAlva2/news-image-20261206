// News-image entry (Node 22, standard library only).
// The front page is drawn once and shipped beside this file as entry.png;
// this program only copies those bytes to /output/entry.png, so both runs
// of the grader write exactly the same file. The shipped image is
// 1024x1024 PNG, ~116 KB — inside the gate's 1 MiB and 1024x1024 caps.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
