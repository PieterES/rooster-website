// Helpers shared by the live ring scenes (src/scripts/ring-scenes/*): easing, a smooth camera/pointer
// path and the mouse pointer drawn on top of a scene. Every scene is a pure function of its time `t`
// (seconds into the loop), so it can be drawn at the screen's full refresh rate.
export type Lang = "nl" | "en";

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** 0..1 progress of t between a and b. */
export const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
export const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/** Smooth path through keys [t, v1, v2, ...] (cubic Hermite with Catmull-Rom tangents): no stop at every key. */
export function track(keys: number[][], t: number): number[] {
  const n = keys.length;
  if (t <= keys[0][0]) return keys[0].slice(1);
  if (t >= keys[n - 1][0]) return keys[n - 1].slice(1);
  let i = 0;
  while (keys[i + 1][0] < t) i++;
  const k0 = keys[Math.max(0, i - 1)], k1 = keys[i], k2 = keys[i + 1], k3 = keys[Math.min(n - 1, i + 2)];
  const h = k2[0] - k1[0];
  const u = (t - k1[0]) / h, u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  return k1.slice(1).map((_, j) => {
    // flat tangents at holds and at turning points: no overshoot (a long hold must stay where it is)
    const up = (k1[j + 1] - k0[j + 1]) * (k2[j + 1] - k1[j + 1]) > 0;
    const down = (k2[j + 1] - k1[j + 1]) * (k3[j + 1] - k2[j + 1]) > 0;
    const m1 = up ? ((k2[j + 1] - k0[j + 1]) / Math.max(1e-6, k2[0] - k0[0])) * h : 0;
    const m2 = down ? ((k3[j + 1] - k1[j + 1]) / Math.max(1e-6, k3[0] - k1[0])) * h : 0;
    return h00 * k1[j + 1] + h10 * m1 + h01 * k2[j + 1] + h11 * m2;
  });
}

/** track() averaged over +-span seconds (triangular weights): takes the corners out of the camera path. */
export function trackSmooth(keys: number[][], t: number, span = 0.6): number[] {
  const n = 8;
  let acc: number[] = [];
  let wsum = 0;
  for (let i = -n; i <= n; i++) {
    const w = 1 - Math.abs(i) / (n + 1);
    const v = track(keys, t + (i / n) * span);
    acc = v.map((x, j) => (acc[j] ?? 0) + x * w);
    wsum += w;
  }
  return acc.map((x) => x / wsum);
}

export interface Move { t0: number; t1: number; x: number; y: number }
/** Where the pointer is at time t: it rests, then glides to the next target along a slight arc. */
export function pointerAt(start: [number, number], moves: Move[], t: number): [number, number] {
  let [px, py] = start;
  for (const m of moves) {
    if (t < m.t0) break;
    if (t >= m.t1) { px = m.x; py = m.y; continue; }
    const k = ease(prog(t, m.t0, m.t1));
    const dx = m.x - px, dy = m.y - py, d = Math.hypot(dx, dy) || 1;
    const arc = Math.sin(Math.PI * k) * d * 0.06;
    return [px + dx * k - (dy / d) * arc, py + dy * k + (dx / d) * arc];
  }
  return [px, py];
}

const ARROW = `<svg viewBox="0 0 24 28" width="24" height="28" aria-hidden="true"><path d="M2.5 2v19l4.6-4.2 3.2 7.2 3.3-1.5-3.2-7H17z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

/** The mouse pointer plus a ring that pulses at every click. Returns its update(t). */
export function pointerLayer(stage: HTMLElement, start: [number, number], moves: Move[], clicks: number[]) {
  const ptr = document.createElement("div");
  ptr.className = "rs-ptr";
  ptr.innerHTML = ARROW;
  const ring = document.createElement("div");
  ring.className = "rs-ring";
  stage.append(ring, ptr);
  const clickPos = clicks.map((c) => pointerAt(start, moves, c));
  return (t: number) => {
    const [x, y] = pointerAt(start, moves, t);
    let press = 1;
    let ringOn = false;
    clicks.forEach((c, i) => {
      const dt = t - c;
      if (dt >= -0.1 && dt < 0.12) press = 0.86;
      if (dt >= 0 && dt < 0.6) {
        const p = dt / 0.6;
        ring.style.transform = `translate3d(${clickPos[i][0]}px,${clickPos[i][1]}px,0) translate(-50%,-50%) scale(${0.3 + p * 1.5})`;
        ring.style.opacity = String(0.85 * (1 - p));
        ringOn = true;
      }
    });
    if (!ringOn) ring.style.opacity = "0";
    ptr.style.transform = `translate3d(${x}px,${y}px,0) scale(${press})`;
  };
}

/**
 * How far a page may scroll at each moment, so the view never runs past the end of the content into empty space:
 * the wanted scroll, capped by the page's height at that moment (measured from the real layout, with the growing
 * blocks set to their height at that time by applyHeights). Returns scroll(t).
 */
export function scrollTable(duration: number, page: HTMLElement, view: number, applyHeights: (t: number) => void, target: (t: number) => number, step = 0.05) {
  const n = Math.ceil(duration / step) + 1;
  const tab = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i * step;
    applyHeights(t);
    tab[i] = Math.min(target(t), Math.max(0, page.offsetHeight - view));
  }
  applyHeights(0);
  return (t: number) => {
    const f = clamp(t / step, 0, n - 1);
    const i = Math.floor(f);
    return tab[i] + (tab[Math.min(n - 1, i + 1)] - tab[i]) * (f - i);
  };
}

/** Sets textContent only when it changed (a scene calls this every frame). */
export function setText(el: HTMLElement, v: string) {
  if ((el as HTMLElement & { _v?: string })._v !== v) {
    (el as HTMLElement & { _v?: string })._v = v;
    el.textContent = v;
  }
}

/** Hours as the app writes them: 22,5 in Dutch, 22.5 in English; whole numbers without a decimal. */
export const fmtH = (h: number, lang: Lang) => String(Math.round(h * 2) / 2).replace(".", lang === "nl" ? "," : ".");

export interface SceneRuntime { update(t: number): void }
export interface SceneDef {
  w: number;
  h: number;
  duration: number;
  /** Smallest comfortable on-screen scale of the stage; narrower hosts zoom in (camera) up to maxZoom. */
  zoomTarget: number;
  maxZoom: number;
  /** Camera keys [t, centreX, centreY, zoom 0..1] in stage pixels. Only used when the host is small. */
  camera: number[][];
  create(stage: HTMLElement, lang: Lang): SceneRuntime;
}
