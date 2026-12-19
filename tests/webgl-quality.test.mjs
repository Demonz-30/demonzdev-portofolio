import test from "node:test";
import assert from "node:assert/strict";
import {
  degradeRenderQuality,
  resolveRenderQuality,
} from "../src/lib/webglQuality.ts";

test("desktop keeps existing high quality path when WebGL2 is available", () => {
  assert.equal(
    resolveRenderQuality({
      webgl2: true,
      mobile: false,
      reducedMotion: false,
      saveData: true,
      deviceMemory: 1,
      hardwareConcurrency: 2,
    }),
    "high"
  );
});

test("missing WebGL2 or reduced motion always falls back to static", () => {
  assert.equal(
    resolveRenderQuality({
      webgl2: false,
      mobile: false,
      reducedMotion: false,
    }),
    "static"
  );
  assert.equal(
    resolveRenderQuality({
      webgl2: true,
      mobile: true,
      reducedMotion: true,
    }),
    "static"
  );
});

test("mobile data saver and very low capability use static fallback", () => {
  const base = {
    webgl2: true,
    mobile: true,
    reducedMotion: false,
  };

  assert.equal(resolveRenderQuality({ ...base, saveData: true }), "static");
  assert.equal(resolveRenderQuality({ ...base, deviceMemory: 2 }), "static");
  assert.equal(resolveRenderQuality({ ...base, hardwareConcurrency: 2 }), "static");
});

test("mid-tier mobile gets reduced WebGL quality instead of static", () => {
  const base = {
    webgl2: true,
    mobile: true,
    reducedMotion: false,
  };

  assert.equal(resolveRenderQuality({ ...base, deviceMemory: 4 }), "reduced");
  assert.equal(resolveRenderQuality({ ...base, hardwareConcurrency: 4 }), "reduced");
  assert.equal(
    resolveRenderQuality({ ...base, deviceMemory: 8, hardwareConcurrency: 8 }),
    "high"
  );
  assert.equal(
    resolveRenderQuality({ ...base, deviceMemory: null, hardwareConcurrency: 8 }),
    "high"
  );
});

test("runtime degradation is monotonic and stops at static", () => {
  assert.equal(degradeRenderQuality("high"), "reduced");
  assert.equal(degradeRenderQuality("reduced"), "static");
  assert.equal(degradeRenderQuality("static"), "static");
});
