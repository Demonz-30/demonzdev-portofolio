export type RenderQuality = "high" | "reduced" | "static";

export interface RenderQualityInput {
  webgl2: boolean;
  mobile: boolean;
  reducedMotion: boolean;
  saveData?: boolean;
  deviceMemory?: number | null;
  hardwareConcurrency?: number | null;
}

export interface DeviceSignals {
  saveData: boolean;
  deviceMemory: number | null;
  hardwareConcurrency: number | null;
}

/**
 * Pick the safest rendering tier without guessing a specific device model.
 * Desktop and capable mobile keep the existing high-quality WebGL path.
 */
export function resolveRenderQuality({
  webgl2,
  mobile,
  reducedMotion,
  saveData = false,
  deviceMemory = null,
  hardwareConcurrency = null,
}: RenderQualityInput): RenderQuality {
  if (!webgl2 || reducedMotion) return "static";
  if (!mobile) return "high";

  if (saveData) return "static";
  if (deviceMemory !== null && deviceMemory <= 2) return "static";
  if (hardwareConcurrency !== null && hardwareConcurrency <= 2) return "static";

  if (
    (deviceMemory !== null && deviceMemory <= 4) ||
    (hardwareConcurrency !== null && hardwareConcurrency <= 4)
  ) {
    return "reduced";
  }

  return "high";
}

export function degradeRenderQuality(quality: RenderQuality): RenderQuality {
  if (quality === "high") return "reduced";
  if (quality === "reduced") return "static";
  return "static";
}

export function readDeviceSignals(): DeviceSignals {
  if (typeof navigator === "undefined") {
    return { saveData: false, deviceMemory: null, hardwareConcurrency: null };
  }

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };

  return {
    saveData: nav.connection?.saveData === true,
    deviceMemory:
      typeof nav.deviceMemory === "number" && Number.isFinite(nav.deviceMemory)
        ? nav.deviceMemory
        : null,
    hardwareConcurrency:
      typeof nav.hardwareConcurrency === "number" &&
      Number.isFinite(nav.hardwareConcurrency)
        ? nav.hardwareConcurrency
        : null,
  };
}

/**
 * Probe WebGL2 support with a throwaway canvas and release the test context.
 * Rejects software-rendered contexts because the full-screen effect is too heavy.
 */
export function probeWebGL2Support(): boolean {
  if (typeof document === "undefined" || typeof window === "undefined") {
    return false;
  }

  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2", {
      failIfMajorPerformanceCaveat: true,
    }) as WebGL2RenderingContext | null;

    if (!gl) return false;

    gl.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.width = 0;
    canvas.height = 0;
    return true;
  } catch {
    return false;
  }
}
