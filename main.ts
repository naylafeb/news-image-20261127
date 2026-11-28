import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Copy the pre-rendered front page for Friday, 27 November 2026 to the
// output directory, then verify what was written before exiting.
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const dest = join(outDir, "entry.png");

const expected = readFileSync(src);
if (expected.length > 1048576) {
  throw new Error(`entry.png is ${expected.length} bytes, over the 1 MiB limit`);
}
if (expected.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
  throw new Error("entry.png is not a PNG file");
}
const expectedHash = createHash("sha256").update(expected).digest("hex");

copyFileSync(src, dest);

const written = readFileSync(dest);
const writtenHash = createHash("sha256").update(written).digest("hex");
if (writtenHash !== expectedHash) {
  throw new Error("entry.png copy failed the sha256 self-check");
}
if (statSync(dest).size !== expected.length) {
  throw new Error("entry.png copy failed the size self-check");
}
