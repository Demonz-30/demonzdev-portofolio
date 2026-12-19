"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  probeWebGL2Support,
  readDeviceSignals,
  resolveRenderQuality,
  type RenderQuality,
} from "@/lib/webglQuality";

interface DeviceCapabilities {
  webgl2: boolean;
  saveData: boolean;
  deviceMemory: number | null;
  hardwareConcurrency: number | null;
}

let cachedCapabilities: DeviceCapabilities | null = null;

function getCapabilitiesSnapshot(): DeviceCapabilities | null {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return null;
  }

  if (cachedCapabilities === null) {
    cachedCapabilities = {
      webgl2: probeWebGL2Support(),
      ...readDeviceSignals(),
    };
  }

  return cachedCapabilities;
}

const subscribeCapabilities = () => () => {};
const getServerCapabilitiesSnapshot = (): null => null;

/**
 * Reads device capabilities through an external-store boundary so render stays
 * hydration-safe and no setState-in-effect cascade is needed.
 */
export function useDeviceRenderQuality(
  mobile: boolean | null,
  reducedMotion: boolean | null
): RenderQuality | null {
  const capabilities = useSyncExternalStore(
    subscribeCapabilities,
    getCapabilitiesSnapshot,
    getServerCapabilitiesSnapshot
  );

  return useMemo(() => {
    if (mobile === null || reducedMotion === null || capabilities === null) {
      return null;
    }

    return resolveRenderQuality({
      webgl2: capabilities.webgl2,
      mobile,
      reducedMotion,
      saveData: capabilities.saveData,
      deviceMemory: capabilities.deviceMemory,
      hardwareConcurrency: capabilities.hardwareConcurrency,
    });
  }, [capabilities, mobile, reducedMotion]);
}
