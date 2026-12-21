"use client";

import { useSyncExternalStore } from "react";

/**
 * A shared clock for event components. The server renders with the time it
 * passes in (`serverNow`); after hydration the client switches to its own clock
 * and ticks every 30 seconds, so a cached page stops promoting an event as soon
 * as it expires in the visitor's browser.
 */
let current = typeof window === "undefined" ? 0 : Date.now();
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;

function subscribe(listener: () => void) {
  listeners.add(listener);
  current = Date.now();
  if (!timer) {
    timer = setInterval(() => {
      current = Date.now();
      listeners.forEach((l) => l());
    }, 30_000);
  }
  return () => {
    listeners.delete(listener);
    if (!listeners.size && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

const getSnapshot = () => current;

export function useNow(serverNow: number): number {
  return useSyncExternalStore(subscribe, getSnapshot, () => serverNow);
}
