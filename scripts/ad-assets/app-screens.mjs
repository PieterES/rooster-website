// The app screens in the ads are the website's own live screens (src/scripts/hero-phone and ring-scenes),
// so the ads follow the app's look. They are bundled with esbuild and mounted in a shadow root, which keeps
// the ad's CSS and the app's CSS out of each other's way.
//
// In the ad HTML put <div data-app='{"story":"look","at":"result"}'></div> (a hero phone story, 390x844) or
// <div data-app='{"scene":"e-rooster","at":0}'></div> (a ring scene, 390x843 or 1400x875 for admin), then call
// mountApps(page). Each element gets el.update(t) to draw another moment (videos).
import { build } from "esbuild";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

const entry = `
import "./src/styles/hero-phone.css";
import "./src/styles/ring-scenes.css";
import { createHeroStage } from "./src/scripts/hero-phone/stage";
import { STORIES } from "./src/scripts/hero-phone/stories";
import eRooster from "./src/scripts/ring-scenes/employee-rooster";
import eBeschikbaar from "./src/scripts/ring-scenes/employee-beschikbaar";
import aRooster from "./src/scripts/ring-scenes/admin-rooster";
import aInstellingen from "./src/scripts/ring-scenes/admin-instellingen";

const SCENES = { "e-rooster": eRooster, "e-beschikbaar": eBeschikbaar, "a-rooster": aRooster, "a-instellingen": aInstellingen };

// Named moments of a story, so the ads don't depend on its timings.
const moment = (at, T) =>
  at === "start" ? 0 : at === "typed" ? T.tap - 0.1 : at === "result" ? T.effect + 2.2 : at;

const reset = "@layer reset { *, ::before, ::after { box-sizing: border-box; margin: 0; padding: 0; border: 0 solid; } svg, img { display: block; } h1, h2, h3, p { font-size: inherit; font-weight: inherit; } }" +
  ":host { display: block; font: 400 16px/1.5 var(--font-body); color: #18201b; letter-spacing: normal; text-align: left; white-space: normal; -webkit-font-smoothing: antialiased; }";

window.mountApps = (css) => {
  for (const host of document.querySelectorAll("[data-app]")) {
    const o = JSON.parse(host.dataset.app);
    const shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML = "<style>" + reset + css + "</style>";
    if (o.story) {
      const stage = createHeroStage(STORIES.find((s) => s.key === o.story), o.lang ?? "nl");
      stage.el.classList.add("is-front");
      stage.el.style.opacity = "1";
      shadow.appendChild(stage.el);
      host.update = (t) => stage.update(t);
      host.timeline = stage.T;
      stage.update(moment(o.at ?? "start", stage.T));
    } else {
      const def = SCENES[o.scene];
      const el = document.createElement("div");
      el.className = "rs-stage";
      el.style.cssText = "position:relative;overflow:hidden;width:" + def.w + "px;height:" + def.h + "px";
      el.dataset.cam = "0";
      shadow.appendChild(el);
      const scene = def.create(el, o.lang ?? "nl");
      // a still has no mouse pointer on it
      if (o.still) shadow.querySelector("style").append(".rs-ptr { display: none !important; }");
      host.update = (t) => scene.update(t);
      scene.update(o.at ?? 0);
    }
  }
};
`;

let bundle;
const bundled = () =>
  (bundle ??= build({
    stdin: { contents: entry, resolveDir: root, loader: "ts" },
    bundle: true, write: false, format: "iife", target: "chrome120", outdir: "out", logLevel: "warning",
  }).then((r) => ({
    js: r.outputFiles.find((f) => f.path.endsWith(".js")).text,
    css: r.outputFiles.find((f) => f.path.endsWith(".css")).text,
  })));

/** Fills every [data-app] element of the page with its screen. */
export async function mountApps(page) {
  const { js, css } = await bundled();
  await page.addScriptTag({ content: js });
  await page.evaluate((c) => window.mountApps(c), css);
  await page.evaluate(() => document.fonts.ready);
}
