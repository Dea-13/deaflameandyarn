/**
 * Creates optimized WebP versions for gallery folders.
 * Originals stay in images/{folder}/; optimized go to images/{folder}/opt/
 *   - {name}.webp      → grid (~900px)
 *   - {name}.full.webp → lightbox (~1600px)
 *
 * Run: npm run optimize-images
 * Incremental: skips when opt file is newer than source.
 */
import { mkdirSync, readdirSync, statSync, existsSync } from "fs";
import { join, dirname, parse } from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const FOLDERS = ["candles", "crochet"];
const IMAGE_EXT = /\.(png|jpe?g|webp|gif)$/i;

function isExcluded(name) {
  const lower = name.toLowerCase();
  return (
    lower.includes("logo") ||
    lower.includes("banner") ||
    lower.startsWith("main-logo") ||
    name === "opt"
  );
}

function listSources(folder) {
  const dir = join(root, "images", folder);
  if (!existsSync(dir)) return [];
  const files = readdirSync(dir).filter(
    (f) => IMAGE_EXT.test(f) && !isExcluded(f)
  );

  const byBase = new Map();
  const rank = (name) => {
    const ext = parse(name).ext.toLowerCase();
    if (ext === ".png" || ext === ".jpg" || ext === ".jpeg") return 0;
    if (ext === ".webp") return 1;
    return 2;
  };

  for (const file of files) {
    const base = parse(file).name;
    const prev = byBase.get(base);
    if (!prev || rank(file) < rank(prev)) byBase.set(base, file);
  }

  return [...byBase.values()].sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
  );
}

function needsRebuild(srcPath, outPath) {
  if (!existsSync(outPath)) return true;
  return statSync(srcPath).mtimeMs > statSync(outPath).mtimeMs;
}

async function optimizeOne(srcPath, thumbPath, fullPath) {
  const base = sharp(srcPath).rotate();
  await Promise.all([
    base
      .clone()
      .resize({ width: 900, withoutEnlargement: true })
      .webp({ quality: 72, effort: 4 })
      .toFile(thumbPath),
    base
      .clone()
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 78, effort: 4 })
      .toFile(fullPath),
  ]);
}

async function processFolder(folder) {
  const sources = listSources(folder);
  const optDir = join(root, "images", folder, "opt");
  mkdirSync(optDir, { recursive: true });

  let created = 0;
  let skipped = 0;

  for (const file of sources) {
    const srcPath = join(root, "images", folder, file);
    const base = parse(file).name;
    const thumbPath = join(optDir, `${base}.webp`);
    const fullPath = join(optDir, `${base}.full.webp`);

    if (!needsRebuild(srcPath, thumbPath) && !needsRebuild(srcPath, fullPath)) {
      skipped++;
      continue;
    }

    try {
      await optimizeOne(srcPath, thumbPath, fullPath);
      created++;
      process.stdout.write(`  ✓ ${folder}/${file}\n`);
    } catch (err) {
      console.error(`  ✗ ${folder}/${file}: ${err.message}`);
    }
  }

  return { total: sources.length, created, skipped };
}

console.log("Optimizing gallery images → WebP…");
for (const folder of FOLDERS) {
  const result = await processFolder(folder);
  console.log(
    `${folder}: ${result.total} sources, ${result.created} optimized, ${result.skipped} up-to-date`
  );
}
console.log("Done.");
