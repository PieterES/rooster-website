// Mounts a live scene inside a ring card's frame. The scene is drawn by the browser every frame (so it
// runs at the screen's refresh rate and stays sharp) instead of playing a recorded clip. On a narrow card
// the "camera" zooms into the part of the stage that matters, so the admin screen stays readable on a phone.
import "../../styles/ring-scenes.css";
import { clamp, trackSmooth, type Lang, type SceneDef } from "./kit";

const loaders: Record<string, () => Promise<{ default: SceneDef }>> = {
  "a-rooster": () => import("./admin-rooster"),
  "e-rooster": () => import("./employee-rooster"),
  "e-beschikbaar": () => import("./employee-beschikbaar"),
  "e-ruilen": () => import("./employee-ruilen"),
  "e-klokken": () => import("./employee-klokken"),
  "a-vandaag": () => import("./admin-overzicht"),
  "a-verzoeken": () => import("./admin-verzoeken"),
  "a-medewerkers": () => import("./admin-medewerkers"),
  "a-uren": () => import("./admin-uren"),
  "a-instellingen": () => import("./admin-instellingen"),
};

export const hasScene = (id: string) => id in loaders;

export function mountScene(frame: HTMLElement, id: string, lang: Lang): { destroy(): void } {
  let dead = false;
  let raf = 0;
  let host: HTMLElement | undefined;
  let ro: ResizeObserver | undefined;

  loaders[id]().then(({ default: def }) => {
    if (dead) return;
    const cs = getComputedStyle(frame);
    const img = frame.querySelector("img");
    host = document.createElement("div");
    host.className = "rs-host";
    host.style.cssText = `opacity:0;left:${cs.paddingLeft};top:${cs.paddingTop};right:${cs.paddingRight};bottom:${cs.paddingBottom};border-radius:${img ? getComputedStyle(img).borderRadius : "0"}`;
    const stage = document.createElement("div");
    stage.className = "rs-stage";
    stage.style.width = `${def.w}px`;
    stage.style.height = `${def.h}px`;
    host.appendChild(stage);
    frame.appendChild(host);
    // Narrow cards zoom in with a camera; scenes with a side panel show it as a pop-up over the list there (stage.dataset.cam).
    const narrow = () => host!.clientWidth > 0 && host!.clientWidth < 700;
    let mode = narrow();
    const make = () => {
      stage.dataset.cam = mode ? "1" : "0";
      stage.innerHTML = "";
      return def.create(stage, lang);
    };
    let scene = make();

    let W = 0;
    let H = 0;
    ro = new ResizeObserver(() => {
      W = host!.clientWidth;
      H = host!.clientHeight;
      if (W && narrow() !== mode) {
        mode = narrow();
        scene = make(); // the pop-up and the pointer's targets differ between the two layouts
      }
    });
    ro.observe(host);

    let t0 = -1;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!W) return;
      if (t0 < 0) t0 = now;
      const frozen = (window as unknown as { __rsFreeze?: number }).__rsFreeze; // lets a test render one moment
      const t = typeof frozen === "number" ? frozen : ((now - t0) / 1000) % def.duration;
      scene.update(t);
      const base = W / def.w;
      // On a wide card (desktop) the whole screen is readable: the camera stays still. Only narrow cards zoom and pan.
      const cam = W < 700;
      const zmax = Math.min(def.maxZoom, Math.max(1, def.zoomTarget / base));
      const [cx, cy, z] = cam ? trackSmooth(def.camera, t) : [def.w / 2, def.h / 2, 0];
      const s = base * (1 + (zmax - 1) * clamp(z));
      const tx = clamp(W / 2 - cx * s, W - def.w * s, 0);
      const ty = clamp(H / 2 - cy * s, H - def.h * s, 0);
      stage.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${s})`;
      // the still under the scene is frame 0, so the fade in is invisible; the fade out returns to it
      host!.style.opacity = typeof frozen === "number" ? "1" : String(Math.min(1, t / 0.45, (def.duration - t) / 0.5));
    };
    raf = requestAnimationFrame(tick);
  });

  return {
    destroy() {
      dead = true;
      cancelAnimationFrame(raf);
      ro?.disconnect();
      host?.remove();
    },
  };
}
