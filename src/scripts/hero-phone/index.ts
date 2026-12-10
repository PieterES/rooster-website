// The homepage hero phone: the three "describe what you want" stories as live screens that follow each other, with the
// text beats synced to the story's time. Replaces the recorded build-* clips (they are still used on the demo pages).
import "../../styles/hero-phone.css";
import { createAllStages } from "./stage";
import type { Lang } from "./stories";

export function initHeroPhone() {
  const hero = document.querySelector<HTMLElement>("[data-hm-hero]");
  const screen = hero?.querySelector<HTMLElement>("[data-hm-screen]");
  if (!hero || !screen) return;
  const lang = (hero.dataset.lang ?? "nl") as Lang;
  const stages = createAllStages(lang);
  const n = stages.length;
  const FEAT = 0; // the shift reduced motion shows, as its finished screen
  const FADE = 700; // ms, crossfade between stories
  const beatEls = hero.querySelectorAll<HTMLElement>("[data-beat]");
  const lows = hero.querySelectorAll<HTMLElement>("[data-low]");
  const dashes = hero.querySelectorAll<HTMLElement>("[data-dashes] [data-i]");
  const phone = hero.querySelector<HTMLElement>("[data-hm-phone]")!;
  const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

  stages.forEach((s) => screen.appendChild(s.el));
  // The stage is drawn at 390x844 and scaled to cover the phone's screen (like the video's object-fit: cover).
  const fit = () => {
    const w = screen.clientWidth, h = screen.clientHeight;
    const k = Math.max(w / 390, h / 844);
    stages.forEach((s) => (s.el.style.transform = `translate(${(w - 390 * k) / 2}px,${(h - 844 * k) / 2}px) scale(${k})`));
  };
  new ResizeObserver(fit).observe(screen);
  fit();

  let clip = 0; // the shift on screen
  let t = stages[0].start;
  let beat = -1;
  let fading = false;
  let raf = 0;
  let last = 0;

  const setBeat = (b: number) => {
    if (b === beat) return;
    beat = b;
    phone.classList.toggle("is-ready", b === 2); // glow once the app is "ready"
    beatEls.forEach((el, i) => {
      el.classList.toggle("is-on", i === b);
      el.classList.toggle("is-past", i < b);
    });
  };
  // Text for the shift that just started: the text below follows the story and the steps above start again at the first one.
  const showText = () => {
    beat = -1;
    lows.forEach((el, i) => el.classList.toggle("is-on", i === clip));
    dashes.forEach((d) => d.classList.toggle("is-on", Number(d.dataset.i) === clip));
    setBeat(0);
  };

  const crossfade = (target = (clip + 1) % n) => {
    if (fading || target === clip) return;
    fading = true;
    const old = stages[clip];
    clip = target;
    t = stages[clip].start;
    stages[clip].update(t);
    stages[clip].el.classList.add("is-front");
    old.el.classList.remove("is-front");
    showText();
    setTimeout(() => (fading = false), FADE + 50);
  };

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    t += last ? Math.min(0.1, (now - last) / 1000) : 0;
    last = now;
    const st = stages[clip];
    st.update(t);
    setBeat(t >= st.cuts[2] ? 2 : t >= st.cuts[1] ? 1 : 0);
    if (t >= st.duration - 0.8) crossfade(); // start fading before the story ends
  };

  dashes.forEach((d) => d.addEventListener("click", () => crossfade(Number(d.dataset.i))));

  // Swipe the text (or the phone) left/right to change shift.
  let sx = 0;
  let sy = 0;
  [hero.querySelector<HTMLElement>("[data-swipe]")!, phone].forEach((el) => {
    el.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    el.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(e.changedTouches[0].clientY - sy)) return;
      crossfade((clip + (dx < 0 ? 1 : n - 1)) % n);
    }, { passive: true });
  });

  stages[0].update(t);
  stages[0].el.classList.add("is-front");
  // the still under the screen is its first frame: once the screen has faded in it can go
  const poster = screen.querySelector<HTMLElement>(".hm-poster");
  setTimeout(() => poster?.remove(), FADE + 300);
  // for a test: show one story at one moment (and stop the clock)
  (window as unknown as { __hpSeek: (c: number, at: number) => void }).__hpSeek = (c, at) => {
    cancelAnimationFrame(raf);
    stages.forEach((st, i) => st.el.classList.toggle("is-front", i === c));
    clip = c;
    t = at;
    stages[c].update(at);
    showText();
    setBeat(at >= stages[c].cuts[2] ? 2 : at >= stages[c].cuts[1] ? 1 : 0);
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || saver) {
    // no motion: the finished screen of the first story, and the full text
    clip = FEAT;
    t = stages[FEAT].T.effect + 1.6;
    stages[FEAT].update(t);
    showText();
    setBeat(2);
  } else {
    new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    }, { threshold: 0.2 }).observe(hero);
  }
}
