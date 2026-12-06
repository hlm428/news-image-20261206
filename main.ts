// news-image-20261206 — "The World in One Page".
// One image summing up Sunday 6 December 2026: the MH370 search resumes,
// Labour wins a second recount in New Zealand, Hegseth's $1.5tn Pentagon ask,
// Benavidez's WBC crown, Australia's 40C heat, and the CIA on Ukraine.
// The program copies the finished front page beside it to /output/entry.png
// and names any gate limit the picture is past on stderr; it copies either
// way, so a local run shows the gate's verdict before you submit.
// Verified locally: entry.png is 484,626 bytes, 1024x1024, and two runs
// write identical bytes (sha256 03a5b492ef155406be1311865076473e5c2b21b6df27d45a9861b491dbf5a3cb).
//
// Run it:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { closeSync, fstatSync, openSync, readSync } from "node:fs";
import { join } from "node:path";

const SRC = new URL("./entry.png", import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const DEST = join(OUT_DIR, "entry.png");

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SRC, DEST);

const report = describePicture(SRC);
console.error(`main.ts: copied entry.png (${report.summary})`);
for (const problem of report.problems) console.error(`main.ts: gate refuses it — ${problem}`);

// ---- picture report: PNG magic, IHDR size, and the gate's caps (1 MiB, 1024x1024) ----
function describePicture(file: URL): { summary: string; problems: string[] } {
  const fd = openSync(file, "r");
  let bytes: number;
  let head: Buffer;
  try {
    bytes = fstatSync(fd).size;
    head = Buffer.alloc(Math.min(bytes, 24));
    head = head.subarray(0, readSync(fd, head, 0, head.length, 0));
  } finally {
    closeSync(fd);
  }
  const problems: string[] = [];
  const magic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  const isPng = head.length >= 24 && magic.every((v, i) => head[i] === v);
  if (!isPng) {
    problems.push("entry.png is not a PNG (its first bytes are not the PNG magic)");
    return { summary: `${bytes.toLocaleString("en-US")} bytes, not a PNG`, problems };
  }
  const width = head.readUInt32BE(16);
  const height = head.readUInt32BE(20);
  const summary = `${bytes.toLocaleString("en-US")} bytes, ${width}x${height} pixels`;
  if (bytes > 1048576) problems.push(`entry.png is ${bytes.toLocaleString("en-US")} bytes (max 1,048,576)`);
  if (width > 1024 || height > 1024) problems.push(`entry.png is ${width}x${height} pixels (max 1024x1024)`);
  if (width < 1 || height < 1) problems.push(`entry.png is ${width}x${height} pixels (min 1x1)`);
  return { summary, problems };
}
