// Renders the live scenes of the homepage wheel (src/scripts/ring-scenes/sky-*.ts) to images.
//   node scripts/ring-stills.mjs                         the first frame of every scene, nl + en, to src/assets/home-ring/<id>[-en].webp
//   node scripts/ring-stills.mjs sky-indelen             one scene
//   node scripts/ring-stills.mjs sky-indelen --at=3,5.2 --out=/tmp/x [--lang=nl]   moments as png, to look at (with the pointer)
// Re-render the stills when the first frame of a scene changes: the scene fades in over its still.
import { build } from "esbuild";
import { chromium } from "playwright";
import { mkdirSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "src/scripts/ring-scenes");
const args = process.argv.slice(2);
const opt = (k) => args.find((a) => a.startsWith(`--${k}=`))?.split("=")[1];
// the scene's id is its file name; the phone scenes have an extra "e-" in the file
const files = Object.fromEntries(readdirSync(dir).filter((f) => /^sky-(?!(kit|today|phone|week|wish)\.)/.test(f)).map((f) => [f.replace(".ts", "").replace("sky-e-", "sky-"), f]));
const ids = args.filter((a) => !a.startsWith("--"));
const at = opt("at")?.split(",").map(Number);
const out = at ? opt("out") ?? path.join(root, "dist-stills") : path.join(root, "src/assets/home-ring");
mkdirSync(out, { recursive: true });

const entry = `import "@fontsource-variable/newsreader/wght.css"; import "./src/styles/ring-scenes.css";
${Object.values(files).map((f, i) => `import s${i} from "./src/scripts/ring-scenes/${f}";`).join("\n")}
const SCENES = { ${Object.keys(files).map((id, i) => `"${id}": s${i}`).join(", ")} };
window.show = async (id, lang) => {
  const def = SCENES[id]; document.body.innerHTML = "";
  const el = document.createElement("div"); el.className = "rs-stage"; el.dataset.cam = "0";
  el.style.width = def.w + "px"; el.style.height = def.h + "px"; document.body.append(el);
  def.create(el, lang); await document.fonts.ready; await new Promise((r) => setTimeout(r, 150));
  el.innerHTML = ""; const s = def.create(el, lang); window.seek = (t) => s.update(t); s.update(0); await document.fonts.ready;
  return { width: def.w, height: def.h };
};`;
const bundle = await build({ stdin: { contents: entry, resolveDir: root, loader: "ts" }, bundle: true, write: false, format: "iife", outdir: "out", loader: { ".woff2": "dataurl", ".woff": "dataurl", ".webp": "dataurl" } });
const text = (ext) => bundle.outputFiles.find((f) => f.path.endsWith(ext)).text;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: at ? 1 : 2 });
page.on("pageerror", (e) => console.error("page error:", e.message));
await page.setContent("<!doctype html><body></body>");
// the reset the site has (Tailwind), and no moving parts in a still
await page.addStyleTag({ content: `*,::before,::after{box-sizing:border-box;margin:0;padding:0;border:0 solid;transition:none!important}${text(".css")}` });
if (!at) await page.addStyleTag({ content: ".rs-ptr{display:none!important}" });
await page.addScriptTag({ content: text(".js") });
for (const id of ids.length ? ids : Object.keys(files)) {
  for (const lang of opt("lang") ? [opt("lang")] : ["nl", "en"]) {
    const size = await page.evaluate(([i, l]) => window.show(i, l), [id, lang]);
    await page.setViewportSize(size);
    for (const t of at ?? [0]) {
      await page.evaluate((x) => window.seek(x), t);
      const png = await page.screenshot();
      const file = at ? `${id}-${lang}-${t}.png` : `${id}${lang === "en" ? "-en" : ""}.webp`;
      if (at) await sharp(png).toFile(path.join(out, file));
      else await sharp(png).resize({ width: size.width > 500 ? 1760 : 780 }).webp({ quality: 88 }).toFile(path.join(out, file));
      console.log(path.join(out, file));
    }
  }
}
await browser.close();
