/**
 * Builds gallery JSON from images/candles and images/crochet folders.
 * Run: npm run sync-galleries
 */
import { readdirSync, readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const outDir = join(root, "src", "_data", "galleries");

const IMAGE_EXT = /\.(png|jpe?g|webp|gif)$/i;

/** Files in gallery folders that are not products (logos, etc.) */
function isExcludedGalleryFile(name) {
  const lower = name.toLowerCase();
  return (
    lower.includes("logo") ||
    lower.startsWith("main-logo") ||
    lower === "mini-logo.webp"
  );
}

function listImages(folder) {
  const dir = join(root, "images", folder);
  return readdirSync(dir)
    .filter((f) => IMAGE_EXT.test(f) && !isExcludedGalleryFile(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
}

function chunk(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) result.push(arr.slice(i, i + size));
  return result;
}

function buildRows(imagePaths, columns = 3) {
  const colClass = columns === 4 ? "col-md-3" : columns === 2 ? "col-md-6" : "col-md-4";
  return chunk(imagePaths, columns).map((group) => ({
    marginClass: "mb-5",
    columns,
    items: group.map((src) => ({
      col: colClass,
      variant: "default",
      src,
    })),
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
  const paths = files.map((f) => `images/${folder}/${f}`);

  return {
    pageClass,
    intro,
    sections: [
      {
        title: sectionTitle,
        rows: buildRows(paths, 3),
      },
    ],
  };
}

const candlesIntro =
  loadIntro("candles") ?? {
    title: "Галерия от ръчно изработени свещи",
    paragraphs: [
      "Всяка свещ разказва своя история...",
      "Добре дошъл в нашия свят на светлина, уют и вдъхновение.",
      "Тук можеш да разгледаш част от ръчно изработените свещи от колекциите на Dea Flame & Yarn –",
      "всяка една сътворена с внимание към детайла, естествени материали и много любов.",
      "Потопи се в галерията и открий вдъхновение за своя дом или подарък за специален човек.",
    ],
    list: [
      "🕯 ароматни свещи в стъкло",
      "🕯 скулптурни свещи с уникален дизайн",
      "🕯 тематични свещи за сезони и празници",
      "🕯 свещи по поръчка",
    ],
  };

const toysIntro =
  loadIntro("knitted-toys") ?? {
    title: "Галерия от ръчно плетени изделия",
    paragraphs: [
      "Добре дошли в нашата вълшебна галерия, където преждата оживява!",
      "Всяка играчка е ръчно изработена с много любов и внимание към детайла.",
      "Насладете се на нашите творения и изберете своя нов пухкав приятел – или направете подарък, който никога няма да бъде забравен. 💝",
    ],
    list: [
      "🎀 Плетени животинки – зайчета, мечета, котенца и други сладури",
      "🎀 Играчки по поръчка – с име, любими цветове или аксесоари",
      "🎀 Декоративни фигурки и ключодържатели",
      "🎀 Тематични колекции за празници и специални поводи",
    ],
  };

const candles = buildGallery(
  "candles-page",
  "candles",
  candlesIntro,
  "Нашите ръчно изработени свещи"
);

const knitted = buildGallery(
  "toys-page",
  "crochet",
  toysIntro,
  "Нашите ръчно плетени изделия"
);

writeFileSync(join(outDir, "candles.json"), JSON.stringify(candles, null, 2), "utf8");
writeFileSync(join(outDir, "knitted-toys.json"), JSON.stringify(knitted, null, 2), "utf8");

console.log(`candles: ${listImages("candles").length} images -> src/_data/galleries/candles.json`);
console.log(`crochet:  ${listImages("crochet").length} images -> src/_data/galleries/knitted-toys.json`);
console.log("Next: npm run build");
