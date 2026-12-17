// A ring of dots: one dot per employee (the price page and its slider). Ported from the design.
export function ring({ on, total, title, sub, r = 5, label }: { on: number; total: number; title: string; sub: string; r?: number; label: string }): string {
  const outer = total > 40 ? Math.ceil(total * 0.56) : total;
  const dot = (i: number, n: number, R: number, k: number) => {
    const a = ((i / n) * 360 - 90) * (Math.PI / 180);
    return `<circle class="${k < on ? "d" : "e"}" cx="${(120 + R * Math.cos(a)).toFixed(1)}" cy="${(120 + R * Math.sin(a)).toFixed(1)}" r="${r}"></circle>`;
  };
  let s = "";
  for (let i = 0; i < outer; i++) s += dot(i, outer, 112, i);
  for (let i = outer; i < total; i++) s += dot(i - outer, total - outer, 95, i);
  return `<svg class="pring" viewBox="0 0 240 240" role="img" aria-label="${label}">${s}<text class="t" x="120" y="128" text-anchor="middle" font-size="46" font-weight="300" letter-spacing="-2">${title}</text><text class="s" x="120" y="152" text-anchor="middle" font-size="13.5">${sub}</text></svg>`;
}
