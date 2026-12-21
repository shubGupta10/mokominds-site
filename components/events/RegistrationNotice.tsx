"use client";

import type { SiteEvent } from "@/lib/events";
import { getRegistrationState } from "@/lib/event-utils";
import { cn } from "@/lib/utils";
import { useNow } from "./useNow";

/** Status line for the event page: closed, sold out, cancelled or past. Renders nothing while open. */
export function RegistrationNotice({ event, serverNow, className }: { event: SiteEvent; serverNow: number; className?: string }) {
  const state = getRegistrationState(event, useNow(serverNow));
  if (state === "open") return null;

  const text = {
    closed: "Registrations for this camp are now closed.",
    "sold-out": "This camp is sold out.",
    cancelled: event.cancellationNotice ?? "This event has been cancelled. We're sorry for the inconvenience.",
    past: "This camp has ended. Thank you to every family who joined us!",
  }[state];

  return (
    <p role="status" className={cn("rounded-2xl bg-[#F7E7E4] px-4 py-3 text-sm font-bold text-xmas-red", className)}>
      {text}
    </p>
  );
}

/** Small badge next to the title for non-open states. */
export function StatusBadge({ event, serverNow }: { event: SiteEvent; serverNow: number }) {
  const state = getRegistrationState(event, useNow(serverNow));
  if (state === "open") return null;
  const label = { closed: "Registrations closed", "sold-out": "Sold out", cancelled: "Cancelled", past: "Past event" }[state];
  return (
    <span className="inline-block rounded-full bg-background px-3 py-1 text-xs font-bold uppercase tracking-[.08em] text-xmas-red">
      {label}
    </span>
  );
}
