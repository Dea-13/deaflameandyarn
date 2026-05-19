/**
 * Reads legacy HTML gallery pages and writes structured JSON for Eleventy.
 */
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { load } from "cheerio";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

function stripComments(html) {
  return html.replace(/<!--[\s\S]*?-->/g, "");
}

function colToLayout(colClass) {
  if (colClass.includes("col-12")) return 1;
  if (colClass.includes("col-md-6")) return 2;
  if (colClass.includes("col-md-3")) return 4;
  return 3;
}

function detectVariant($col) {
  if ($col.find(".cream_box-valentine").length) return "valentine";
  if ($col.find(".cream_box-halloween").length) return "halloween";
  if ($col.find(".cream_box").length) return "default";
  return "plain";
}

function extractItem($col) {
  const colClass =
    $col.attr("class")?.split(/\s+/).find((c) => c.startsWith("col")) || "col-md-4";
  const $img = $col.find("img").first();
  if (!$img.length) return null;

  const src = $img.attr("src");
  if (!src || src.includes("logo")) return null;

  const $h2 = $col.find("h2").first();
  const title = $h2.text().trim() || undefined;
  const titleHidden = $h2.attr("style")?.includes("visibility: hidden") || false;
  const titleClass = $h2.attr("class")?.includes("halloween-title")
    ? "halloween-title"
    : undefined;

  const imgClass = $img.attr("class") || undefined;
  const $creamImg = $col.find(".cream_img").first();
  let imgWrapperClass;
  if ($creamImg.hasClass("christmas-main")) imgWrapperClass = "christmas-main";

  return {
    col: colClass,
    variant: detectVariant($col),
    src,
    title,
    titleHidden: titleHidden || undefined,
    titleClass,
    imageClass: imgClass,
    imgWrapperClass,
  };
}

function extractGalleryFromHtml(htmlPath, pageClass) {
  const html = stripComments(readFileSync(join(root, htmlPath), "utf8"));
  const $ = load(html, { decodeEntities: false });
  const $scope = $(".gallery .container").first();
  if (!$scope.length) throw new Error(`No .gallery .container in ${htmlPath}`);

  const intro = {
    title: $scope.find("h1.cream_taital").first().text().trim(),
    paragraphs: [],
    list: [],
  };

  $scope.find(".row").first().find("p.cream_text").each((_, el) => {
    intro.paragraphs.push($(el).text().trim());
  });

  $scope.find("li.cream_text-li").each((_, el) => {
    intro.list.push($(el).text().trim());
  });

  const sections = [];
  const $headings = $scope.find("> h2");

  $headings.each((_, h2) => {
    const $h2 = $(h2);
    const section = {
      title: $h2.text().trim(),
      titleClass: $h2.hasClass("halloween-title") ? "halloween-title" : undefined,
      rows: [],
    };

    let $next = $h2.next();
    if ($next.is("p")) {
      section.description = $next.text().trim();
      $next = $next.next();
    }

    while ($next.length && !$next.is("h2") && !$next.is("hr")) {
      if ($next.hasClass("cream_section_2")) {
        const items = [];
        $next.find("[class*='col-md'], [class*='col-12']").each((_, col) => {
          const item = extractItem($(col));
          if (item) items.push(item);
        });

        if (items.length) {
          const marginMatch = $next.attr("class")?.match(/mb-\d+/);
          section.rows.push({
            marginClass: marginMatch ? marginMatch[0] : "mb-5",
            columns: colToLayout(items[0]?.col || "col-md-4"),
            items,
          });
        }
      }
      $next = $next.next();
    }

    if (section.rows.length) sections.push(section);
  });

  // Rows without section heading (e.g. valentine grids right after intro)
  const $firstH2 = $scope.find("> h2").first();
  if ($firstH2.length) {
    let $el = $scope.children().first();
    const orphanRows = [];
    while ($el.length && !$el.is($firstH2)) {
      if ($el.hasClass("cream_section_2")) {
        const items = [];
        $el.find("[class*='col-md'], [class*='col-12']").each((_, col) => {
          const item = extractItem($(col));
          if (item) items.push(item);
        });
        if (items.length) {
          const marginMatch = $el.attr("class")?.match(/mb-\d+/);
          orphanRows.push({
            marginClass: marginMatch ? marginMatch[0] : "mb-5",
            columns: colToLayout(items[0]?.col || "col-md-4"),
            items,
          });
        }
      }
      $el = $el.next();
    }
    if (orphanRows.length && sections.length) {
      sections[0].rows = [...orphanRows, ...sections[0].rows];
    }
  }

  return { pageClass, intro, sections };
}

const outDir = join(root, "src", "_data", "galleries");
mkdirSync(outDir, { recursive: true });

const knitted = extractGalleryFromHtml("legacy/knitted-toys.html", "toys-page");
const candles = extractGalleryFromHtml("legacy/candles.html", "candles-page");

writeFileSync(join(outDir, "knitted-toys.json"), JSON.stringify(knitted, null, 2), "utf8");
writeFileSync(join(outDir, "candles.json"), JSON.stringify(candles, null, 2), "utf8");

const countImages = (g) =>
  g.sections.reduce((n, s) => n + s.rows.reduce((m, r) => m + r.items.length, 0), 0);

console.log(`knitted-toys: ${knitted.sections.length} sections, ${countImages(knitted)} images`);
console.log(`candles: ${candles.sections.length} sections, ${countImages(candles)} images`);
