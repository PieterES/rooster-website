// Counts a number up from 0 (or `from`) the first time it comes into view: straight away on page load when it is
// already on screen, otherwise on the first scroll to it. It stays at its final value afterwards (no
// reset when it leaves the screen). The final value is already in the HTML, so without JS (or with
// reduced motion) nothing changes. Used by the pricing cards and the stats strip.
export function countUp(el: HTMLElement, target: number, format: (n: number) => string, ms = 1400, from = 0) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el.textContent = format(from);
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / ms);
        el.textContent = format(from + (target - from) * (1 - Math.pow(1 - t, 3)));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    },
    { threshold: 0.3 },
  );
  io.observe(el);
}
