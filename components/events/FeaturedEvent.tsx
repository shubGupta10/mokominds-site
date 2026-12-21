"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SiteEvent } from "@/lib/events";
import { formatPrice, getEventPath, getRegistrationState, isPromotable } from "@/lib/event-utils";
import { Container } from "@/components/layout/Container";
import { PineTree } from "./PineTree";
import { WhatsAppCTA } from "./WhatsAppCTA";
import { useNow } from "./useNow";

const STATE_PILL = {
  open: "Now open",
  closed: "Registrations closed",
  "sold-out": "Sold out",
  cancelled: "Cancelled",
  past: "Ended",
} as const;

/** Homepage banner for the featured event. Stays after the popup is dismissed. */
export function FeaturedEvent({ event, serverNow }: { event: SiteEvent; serverNow: number }) {
  const now = useNow(serverNow);
  if (!isPromotable(event, now)) return null;
  const state = getRegistrationState(event, now);
  const price = formatPrice(event.price.amount);

  return (
    <Container>
      <aside aria-label={`${event.name} announcement`} className="w-full">
      <div className="relative flex flex-wrap items-center gap-3 overflow-hidden rounded-[22px] bg-pine py-3.5 pl-6 pr-3.5 text-background shadow-[0_14px_34px_-18px_rgba(36,82,60,.7)] sm:flex-nowrap sm:gap-5 sm:py-4 sm:pl-[30px] sm:pr-[18px]">
        <div aria-hidden className="snow-dots absolute inset-0 opacity-15" />
        <div aria-hidden className="candy-stripe absolute inset-y-0 left-0 w-2.5" />
        <div className="relative flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 sm:size-[62px]">
          <PineTree className="w-9 sm:w-[46px]" />
        </div>
        <div className="relative min-w-0 flex-1">
          <p className="text-[10.5px] font-bold uppercase tracking-[.12em] text-primary sm:text-xs">
            <span className="mr-2 rounded-full bg-xmas-red px-2 py-0.5 text-[10.5px] tracking-[.1em] text-background sm:text-[11px]">
              {STATE_PILL[state]}
            </span>
            {event.organizers.map((o) => o.shortName ?? o.name).join(" × ")}
          </p>
          <h2 className="mt-0.5 text-xl font-bold text-white sm:text-2xl">{event.name}</h2>
          <p className="mt-0.5 text-[13.5px] font-semibold text-background/90 sm:text-[14.5px]">
            <b className="text-white">{event.dateLabelShort}</b>
            <span className="mx-1.5 opacity-50">•</span>
            <span className="hidden sm:inline">
              {event.timeLabel}
              <span className="mx-1.5 opacity-50">•</span>
            </span>
            {event.ageLabel.replace(" years", "")}
            <span className="mx-1.5 opacity-50">•</span>
            <span className="hidden sm:inline">
              {event.venue.address.split(",")[0]}
              <span className="mx-1.5 opacity-50">•</span>
            </span>
            <b className="text-white">{price}</b> <span className="hidden sm:inline">for all {event.sessions.length} days</span>
            <span className="sm:hidden">/ {event.sessions.length} days</span>
          </p>
        </div>
        <div className="relative flex w-full gap-2.5 sm:w-auto sm:shrink-0">
          <WhatsAppCTA
            event={event}
            serverNow={serverNow}
            variant="cream"
            label="Register via WhatsApp"
            shortLabel="Register"
            className="flex-1 px-4 py-3 text-sm shadow-none sm:flex-none sm:text-[15px]"
          />
          <Link
            href={getEventPath(event)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-background/60 px-4 py-2.5 text-sm font-bold text-background transition hover:bg-background hover:text-pine-dark focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/60 sm:flex-none sm:text-[15px]"
          >
            <span className="sm:hidden">Explore</span>
            <span className="hidden sm:inline">Explore the camp</span>
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
      </aside>
    </Container>
  );
}
