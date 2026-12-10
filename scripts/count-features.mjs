// Counts the "feat:" commits in the app repo (HorecaRooster): every one of them is a feature that was
// built (from a customer's request or our own). Writes src/data/feature-count.json, which the counter
// strip shows. Run it before a release: `npm run count:features [path-to-app-repo]`.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const repo = process.argv[2] ?? new URL("../../HorecaRooster", import.meta.url).pathname;
const out = execFileSync("git", ["-C", repo, "rev-list", "--count", "--no-merges", "--grep=^feat", "HEAD"], { encoding: "utf8" });
const features = Number(out.trim());
if (!Number.isFinite(features)) throw new Error("could not count feat commits in " + repo);
writeFileSync(new URL("../src/data/feature-count.json", import.meta.url), JSON.stringify({ features }) + "\n");
console.log(`features: ${features}`);
