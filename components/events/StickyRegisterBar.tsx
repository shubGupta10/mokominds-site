"use client";

import { useEffect, useState } from "react";
import type { SiteEvent } from "@/lib/events";
import { formatPrice, getRegistrationState } from "@/lib/event-utils";
import { cn } from "@/lib/utils";
import { WhatsAppCTA } from "./WhatsAppCTA";
import { useNow } from "./useNow";

/** Persistent registration bar on small screens (event page only). Slides away over the footer. */
export function StickyRegisterBar({ event, serverNow }: { event: SiteEvent; serverNow: number }) {
  const state = getRegistrationState(event, useNow(serverNow));
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), { threshold: 0 });
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  if (state !== "open") return null;
  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-border bg-[#FFFBF4] px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 shadow-[0_-10px_30px_-12px_rgba(0,0,0,.25)] transition-transform duration-300 md:hidden",
        footerVisible && "translate-y-full",
      )}
    >
      <p className="shrink-0 text-[13px] font-semibold leading-tight text-muted-foreground">
        <b className="block text-xl text-xmas-red">{formatPrice(event.price.amount)}</b>
        all {event.sessions.length} days
      </p>
      <WhatsAppCTA event={event} serverNow={serverNow} className="flex-1 px-3 py-3 text-[15px]" />
    </div>
  );
}
