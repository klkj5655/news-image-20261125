// news-image-20261125 entry (Node 22, standard library only).
// The program writes the entry image to /output/entry.png.
// It simply copies the image held in this repository; it uses no
// network, so both grading runs write identical bytes.
//
// Run locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL("./entry.png", import.meta.url), join(outDir, "entry.png"));
