/**
 * Builds gallery JSON from images/candles and images/crochet folders.
 * Prefers optimized WebP in images/{folder}/opt/ when available.
 * Run: npm run sync-galleries
 */
import { readdirSync, readFileSync, writeFileSync, existsSync } from "fs";
import { join, dirname, parse } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const outDir = join(root, "src", "_data", "galleries");

const IMAGE_EXT = /\.(png|jpe?g|webp|gif)$/i;

function isExcludedGalleryFile(name) {
  const lower = name.toLowerCase();
  return (
    lower.includes("logo") ||
    lower.includes("banner") ||
    lower.startsWith("main-logo") ||
    lower === "mini-logo.webp" ||
    name === "opt"
  );
}

/** Prefer raster masters over sidecar .webp with the same basename. */
function listImages(folder) {
  const dir = join(root, "images", folder);
  const files = readdirSync(dir).filter(
    (f) => IMAGE_EXT.test(f) && !isExcludedGalleryFile(f)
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

function resolvePaths(folder, file) {
  const base = parse(file).name;
  const thumbRel = `images/${folder}/opt/${base}.webp`;
  const fullRel = `images/${folder}/opt/${base}.full.webp`;
  const originalRel = `images/${folder}/${file}`;

  const thumbAbs = join(root, thumbRel);
  const fullAbs = join(root, fullRel);

  return {
    src: existsSync(thumbAbs) ? thumbRel : originalRel,
    full: existsSync(fullAbs) ? fullRel : originalRel,
  };
}

function chunk(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) result.push(arr.slice(i, i + size));
  return result;
}

function buildRows(folder, files, columns = 3) {
  const colClass = columns === 4 ? "col-md-3" : columns === 2 ? "col-md-6" : "col-md-4";
  const items = files.map((file) => {
    const { src, full } = resolvePaths(folder, file);
    return {
      col: colClass,
      variant: "default",
      src,
      full,
    };
  });

  return chunk(items, columns).map((group) => ({
    marginClass: "mb-5",
    columns,
    items: group,
  }));
}

function loadIntro(key) {
  const path = join(outDir, `${key}.json`);
  try {
    const data = JSON.parse(readFileSync(path, "utf8"));
    return data.intro;
  } catch {
    return null;
  }
}

function buildGallery(pageClass, folder, intro, sectionTitle) {
  const files = listImages(folder);

  return {
    pageClass,
    intro,
    sections: [
      {
        title: sectionTitle,
        rows: buildRows(folder, files, 3),
      },
    ],
  };
}

const candlesIntro =
  loadIntro("candles") ?? {
    title: "Ръчно изработени свещи",
    paragraphs: [
      "Уникални форми, натурални материали и внимание към всеки детайл.",
    ],
    list: ["Ароматни", "Скулптурни", "По поръчка"],
  };

const toysIntro =
  loadIntro("knitted-toys") ?? {
    title: "Ръчно плетени изделия",
    paragraphs: [
      "Меки прежди, внимание към детайла и малки приятели с характер.",
    ],
    list: ["Амигуруми", "По поръчка", "Подаръци"],
  };

const candles = buildGallery("candles-page", "candles", candlesIntro, "");
const knitted = buildGallery("toys-page", "crochet", toysIntro, "");


writeFileSync(join(outDir, "candles.json"), JSON.stringify(candles, null, 2), "utf8");
writeFileSync(join(outDir, "knitted-toys.json"), JSON.stringify(knitted, null, 2), "utf8");

console.log(`candles: ${listImages("candles").length} images -> src/_data/galleries/candles.json`);
console.log(`crochet:  ${listImages("crochet").length} images -> src/_data/galleries/knitted-toys.json`);
