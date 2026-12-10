// The counters strip (src/components/StatsCounter.astro). The numbers are not stored here: the strip
// fetches them from the app (GET <PUBLIC_STATS_API>, default https://app.gedekt.com/api/public/stats;
// src/lib/public-stats.ts in the HorecaRooster repo defines what each one counts). Only the labels live here.
export const STATS_API = import.meta.env.PUBLIC_STATS_API ?? "https://app.gedekt.com/api/public/stats";

// A counter is only shown when its real number is at least this: a small number (or a 0) is true but does
// not help, so it stays hidden until it has grown. Nothing is ever invented.
export const STATS_MIN = 25;

// "Features created" is not in the API: it is the number of feat: commits in the app repo, written to
// feature-count.json by `npm run count:features` (scripts/count-features.mjs). Run it before a release.
import featureCount from "./feature-count.json";
export const FEATURES_BUILT: number = featureCount.features;

// `key` is the field in the API response
export const stats = [
  { key: "roosters", nl: "roosters gemaakt", en: "schedules made" },
  { key: "shifts", nl: "diensten gepland", en: "shifts planned" },
  { key: "hours", nl: "uren gecorrigeerd", en: "hours corrected" },
  { key: "swaps", nl: "diensten geruild", en: "shifts swapped" },
  { key: "features", nl: "functies gebouwd", en: "features created" },
] as const;
