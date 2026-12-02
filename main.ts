// Cutest Kitten Picture Showdown — u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115
//
// The entry is a single AI-generated picture of a tiny ginger kitten
// peeking out of a woven basket lined with a cream knitted blanket,
// paws on the rim, big glossy eyes on the camera, warm golden light.
//
// The picture is shipped in this repository as kitten.png (generated
// during the build with an image model, then resized to 896x896 and
// optimised so it fits the 1 MiB gate). This program is fully offline
// and deterministic: it copies exactly those bytes to /output/entry.png,
// so every run produces the same file.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "kitten.png");
const outDir = "/output";
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Sanity check: the written file must be a whole PNG and fit the gate.
const bytes = readFileSync(target);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(pngMagic)) {
  throw new Error("entry.png is not a PNG");
}
if (statSync(target).size > 1_048_576) {
  throw new Error("entry.png exceeds the 1 MiB gate");
}
console.log(`Wrote ${target} (${bytes.length} bytes)`);
