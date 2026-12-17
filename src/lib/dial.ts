// The dial of the home page: every dash is one person for a quarter of an hour (green: worked, light: still to come,
// orange: nobody yet). Ported from the design (website-look/build.mjs). Returns the SVG as a string.
const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return (h < 6 ? h + 24 : h) * 60 + m;
};

export type DialRow = [name: string | null, from: string, to: string];

interface DialOptions {
  rows: DialRow[];
  now: string;
  label: string;
  /** Big number in the middle, drawn twice: before and after the open shift is filled. */
  mid: string;
  caption: string;
  from?: number;
  to?: number;
}

export const dialBig = (n: number, total: number, cls = "") => `<text class="big ${cls}" y="-32" text-anchor="middle">${n}<tspan class="of" dx="5" dy="-34">/${total}</tspan></text>`;

export function dial({ rows, now, label, mid, caption, from = 480, to = 1500 }: DialOptions): string {
  const R = 141;
  const STEP = 22;
  const LEN = 15.5;
  const f = (v: number) => Number(v.toFixed(1));
  const ang = (m: number) => (((m - from) / (to - from)) * 172 + 4) * (Math.PI / 180);
  const pt = (r: number, a: number): [number, number] => [f(-Math.cos(a) * r), f(-Math.sin(a) * r)];
  let out = "";
  let most = 0;
  const h: Record<number, number> = {};
  let n = 0;
  for (let t = from; t < to; t += 15) {
    const kinds: string[] = [];
    const on = rows.filter(([, a, b]) => t + 7 >= toMin(a) && t + 7 < toMin(b));
    for (const [name] of on) if (name) kinds.push(t + 7 < toMin(now) ? "d" : "f");
    for (const [name] of on) if (!name) kinds.push("o");
    kinds.sort((a, b) => "dfo".indexOf(a) - "dfo".indexOf(b));
    most = Math.max(most, kinds.length);
    h[t] = kinds.length;
    out += kinds
      .map((k, i) => {
        const r = R + i * STEP;
        const a = ang(t + 7.5);
        const [x, y] = pt(r, a);
        const [X, Y] = pt(r + LEN, a);
        return `<path class="${k} p" style="--i:${n}" d="M${x} ${y}L${X} ${Y}" stroke-width="${(3.9 + i * 0.36).toFixed(2)}"></path>`;
      })
      .join("");
    n++;
  }
  const flag = Math.max(R + most * STEP + 14, 226);
  const hours = [480, 660, 840, 1020, 1200, 1380]
    .filter((m) => Math.abs(m - toMin(now)) > 60)
    .map((m) => {
      const [x, y] = pt(R + Math.max(h[m] ?? 0, h[m - 15] ?? 0) * STEP + 17, ang(m));
      return `<text x="${x}" y="${y + (m === 480 ? -2 : 5)}" text-anchor="middle">${String((m / 60) % 24).padStart(2, "0")}</text>`;
    })
    .join("");
  const a = ang(toMin(now));
  const [x, y] = pt(132, a);
  const [X, Y] = pt(flag, a);
  const w = R + most * STEP + 34;
  return `<svg class="dial" data-rv-in viewBox="${-w} ${-(flag + 30)} ${w * 2} ${flag + 34}" role="img" aria-label="${label}"><path class="plate" d="M-124 0A124 124 0 0 1 124 0V6H-124Z"></path>${out}${hours}<path class="hand" d="M${x} ${y}L${X} ${Y}"></path><g transform="translate(${X} ${Y - 6})"><rect class="flag" x="-36" y="-17.500" width="72" height="35" rx="17.500"></rect><text class="flag-t" y="6" text-anchor="middle">${now}</text></g>${mid}<text y="3" text-anchor="middle" style="font-size:16.5px;fill:var(--ink)">${caption}</text></svg>`;
}
