"use client";

import { useCallback, useSyncExternalStore } from "react";

function getServerSnapshot(): null {
  return null;
}

/**
 * Hydration-safe media query subscription.
 * Returns null on the server and during hydration so callers can avoid
 * mounting WebGL or desktop-only branches before the real capability is known.
 */
export function useMediaQuery(query: string): boolean | null {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (typeof window === "undefined") return () => {};
      const mq = window.matchMedia(query);

      if (typeof mq.addEventListener === "function") {
        mq.addEventListener("change", onStoreChange);
        return () => mq.removeEventListener("change", onStoreChange);
      }

      mq.addListener(onStoreChange);
      return () => mq.removeListener(onStoreChange);
    },
    [query]
  );

  const getSnapshot = useCallback(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia(query).matches;
  }, [query]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
