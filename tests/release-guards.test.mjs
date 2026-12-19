import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

const hero = read("src/components/sections/Hero.tsx");
const logo = read("src/components/canvas/DemonzLogo.tsx");
const guard = read("src/components/canvas/WebGLGuard.tsx");
const css = read("src/app/globals.css");
const layout = read("src/app/layout.tsx");
const cursor = read("src/components/ui/CustomCursor.tsx");
const videoBg = read("src/components/sections/HomepageVideoBackground.tsx");
const headers = read("public/_headers");

test("Hero uses hydration-safe media queries and explicit WebGL fallback boundaries", () => {
  assert.match(hero, /useMediaQuery\("\(max-width: 767px\)"\)/);
  assert.match(hero, /useMediaQuery\("\(prefers-reduced-motion: reduce\)"\)/);
  assert.match(hero, /useDeviceRenderQuality/);
  assert.match(hero, /useWebGLBootReady/);
  assert.match(hero, /<WebGLBoundary/);
  assert.match(hero, /StaticHeroLogo/);
  assert.doesNotMatch(hero, /useState\(false\);\s*\n\s*const \[prefersReducedMotion/);
});

test("WebGL components handle context loss and preserve high-quality defaults", () => {
  assert.match(guard, /webglcontextlost/);
  assert.match(guard, /event\.preventDefault\(\)/);
  assert.match(logo, /onContextLost/);
  assert.match(logo, /quality = "high"/);
  assert.match(logo, /quality === "reduced" \? 0\.75 : \[1, 1\]/);
  assert.match(logo, /quality === "reduced" \? 1 : \[1, 1\.5\]/);
  assert.match(logo, /quality === "reduced" \? "default" : "high-performance"/);
});

test("mobile adaptive quality keeps the existing effect and logo paths", () => {
  assert.match(hero, /handleSlowFrame/);
  assert.match(hero, /degradeRenderQuality/);
  assert.match(hero, /w-\[min\(86vw,400px,51\.4svh\)\] aspect-\[454\/512\] hero-mobile-artifact z-\[1\]/);
  assert.match(logo, /planeGeometry args=\{\[LOGO_PLANE_HEIGHT \* LOGO_ASPECT, LOGO_PLANE_HEIGHT, 64, 64\]\}/);
  assert.match(logo, /planeGeometry args=\{\[viewport\.width, viewport\.height, 1, 1\]\}/);
});

test("theme transition coverage includes brand and border tokens", () => {
  assert.match(css, /html\.theme-transition \[class\*="border-border"\]/);
  assert.match(css, /html\.theme-transition \[class\*="bg-brand-purple"\]/);
  assert.match(css, /html\.theme-transition \[class\*="text-on-brand"\]/);
  assert.match(css, /pointer-events: none !important/);
});

test("no-JS preloader fallback and custom cursor ownership stay safe", () => {
  assert.match(layout, /<noscript>/);
  assert.match(layout, /\.demonz-preloader\{display:none!important\}/);
  assert.doesNotMatch(css, /body\s*\{\s*cursor:\s*none/);
  assert.match(css, /html\.custom-cursor-enabled/);
  assert.match(cursor, /classList\.toggle\("custom-cursor-enabled", nextEnabled\)/);
  assert.match(cursor, /classList\.remove\("custom-cursor-enabled"\)/);
});

test("background video respects reduced motion after boot events", () => {
  assert.doesNotMatch(videoBg, /autoPlay/);
  assert.match(videoBg, /if \(prefersReducedMotion\(\)\) return;/);
  assert.match(videoBg, /media\.add\("\(prefers-reduced-motion: no-preference\)"[\s\S]*onPlay\(\)/);
  assert.match(videoBg, /media\.add\("\(prefers-reduced-motion: reduce\)"[\s\S]*video\.pause\(\)/);
});

test("unhashed public assets are revalidated instead of immutable", () => {
  assert.match(headers, /\/_next\/static\/\*\s+Cache-Control: public, max-age=31536000, immutable/);
  assert.doesNotMatch(headers, /\/assets\/\*\s+Cache-Control: public, max-age=31536000, immutable/);
  assert.match(
    headers,
    /\/assets\/\*\s+Cache-Control: public, max-age=86400, stale-while-revalidate=604800/
  );
});
