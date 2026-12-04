// make.fun bounty news-image-20261204 — copy the entry image to the output directory.
// Runs on Node 22+ with type stripping: `node main.ts`. No dependencies, no build step.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE = "entry.png";
// Resolve beside this script, not beside the working directory the grader runs us from.
const SOURCE_PATH = join(dirname(fileURLToPath(import.meta.url)), SOURCE);
const FILE_NAME = "entry.png";
const DEFAULT_OUTPUT_DIR = "/output";
const EXPECTED_DIMENSION = 1024;
const MAX_BYTES = 1024 * 1024; // 1 MiB
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

type Image = { width: number; height: number; size: number };

function sha256(bytes: Uint8Array): string {
  return createHash("sha256").update(bytes).digest("hex");
}

// Returns the IHDR dimensions, or null when the bytes are not a PNG.
function readPng(bytes: Buffer): Image | null {
  if (bytes.length < 33 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) return null;
  if (bytes.subarray(12, 16).toString("latin1") !== "IHDR") return null;
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
    size: bytes.length,
  };
}

// Throws a refusal message when the source must not be submitted.
function check(image: Image | null): Image {
  if (image === null) throw new Error(`${SOURCE} is not a PNG`);
  if (image.width !== EXPECTED_DIMENSION || image.height !== EXPECTED_DIMENSION) {
    throw new Error(
      `${SOURCE} is ${image.width}x${image.height}, expected ${EXPECTED_DIMENSION}x${EXPECTED_DIMENSION}`,
    );
  }
  if (image.size > MAX_BYTES) {
    throw new Error(`${SOURCE} is ${image.size} bytes, larger than ${MAX_BYTES} (1 MiB)`);
  }
  return image;
}

async function main(): Promise<void> {
  const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR);
  const target = join(outputDir, FILE_NAME);

  const source = await readFile(SOURCE_PATH);
  const image = check(readPng(source));

  await mkdir(outputDir, { recursive: true });
  await writeFile(target, source);

  const written = await readFile(target);
  const digest = sha256(source);
  if (sha256(written) !== digest) throw new Error(`${target} does not match ${SOURCE}`);

  console.log(
    `${target} ${image.width}x${image.height} ${image.size} bytes, read ${SOURCE_PATH}, wrote ${written.length} bytes sha256:${digest}`,
  );
}

try {
  await main();
} catch (error) {
  // Refusals are our own Error objects; anything the filesystem throws is not.
  const isRefusal = error instanceof Error && !("code" in error);
  const message = error instanceof Error ? error.message : String(error);
  console.error(`makefun: ${message}`);
  process.exit(isRefusal ? 1 : 2);
}
