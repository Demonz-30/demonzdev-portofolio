import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const out = new URL("../out/", import.meta.url);

const requiredFiles = [
  "index.html",
  "404.html",
  "work/index.html",
  "work/kitchen-ledger/index.html",
  "work/signallens/index.html",
  "work/xemon-voice-command/index.html",
  "work/demonz-coffee/index.html",
  "creative/index.html",
  "creative/photography/index.html",
  "creative/videography/index.html",
  "creative/vibe-coding/index.html",
  "assets/projects/kitchen-ledger-hero.png",
];

for (const file of requiredFiles) {
  if (!existsSync(new URL(file, out))) {
    throw new Error(`Missing static export file: out/${file}`);
  }
}

const home = readFileSync(new URL("index.html", out), "utf8");
for (const marker of ['rel="canonical"', "DEMONZDEV"]) {
  if (!home.includes(marker)) {
    throw new Error(`Homepage export is missing expected marker: ${marker}`);
  }
}

const cssDir = new URL("_next/static/chunks/", out);
if (!existsSync(cssDir)) throw new Error("Missing out/_next/static/chunks");

const files = [];
function walk(path) {
  for (const name of readdirSync(path)) {
    const full = join(path, name);
    const stat = statSync(full);
    if (stat.isDirectory()) walk(full);
    else files.push({ full, size: stat.size });
  }
}
walk(out.pathname);

const maxBytes = 25 * 1024 * 1024;
const oversized = files.filter((file) => file.size > maxBytes);
if (oversized.length) {
  throw new Error(
    `Files exceed Cloudflare Pages 25 MiB limit: ${oversized
      .map((file) => `${file.full} (${file.size})`)
      .join(", ")}`
  );
}

const cssText = files
  .filter((file) => file.full.endsWith(".css"))
  .map((file) => readFileSync(file.full, "utf8"))
  .join("\n");

for (const marker of [
  "hero-mobile-artifact",
  "border-border",
  "bg-brand-purple",
  "theme-transition",
]) {
  if (!cssText.includes(marker)) {
    throw new Error(`Export CSS is missing expected marker: ${marker}`);
  }
}

console.log(
  `Static export verified: ${files.length} files, ${(files.reduce((total, file) => total + file.size, 0) / 1024 / 1024).toFixed(2)} MiB, all files <= 25 MiB.`
);
