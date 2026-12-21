"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Calendar, Clock, MapPin, Navigation, Star, Users, X } from "lucide-react";
import type { SiteEvent } from "@/lib/events";
import { formatPrice, getEventPath, isPromotable, isRegistrationOpen } from "@/lib/event-utils";
import { EventLogos } from "./EventLogos";
import { PineTree } from "./PineTree";
import { WhatsAppCTA } from "./WhatsAppCTA";
import { useNow } from "./useNow";

const OPEN_DELAY_MS = 800;
const storageKey = (slug: string) => `mokominds:event-popup-dismissed:${slug}`;

/** sessionStorage can throw (private mode, disabled storage): never let it break the page. */
function readDismissed(slug: string): boolean {
  try {
    return window.sessionStorage.getItem(storageKey(slug)) === "1";
  } catch {
    return false;
  }
}
function writeDismissed(slug: string) {
  try {
    window.sessionStorage.setItem(storageKey(slug), "1");
  } catch {
    /* storage unavailable: the popup simply may show again */
  }
}

export function EventPopup({ event, serverNow }: { event: SiteEvent; serverNow: number }) {
  const now = useNow(serverNow);
  // The popup only invites sign-ups, so it runs while registration is open.
  // The homepage banner keeps showing (with its status) until the event expires.
  const active = isPromotable(event, now) && isRegistrationOpen(event, now);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  // Open automatically shortly after the homepage becomes interactive, once per session.
  useEffect(() => {
    if (!active || readDismissed(event.slug)) return;
    const t = window.setTimeout(() => setOpen(true), OPEN_DELAY_MS);
    return () => window.clearTimeout(t);
  }, [active, event.slug]);

  const close = useCallback(() => {
    writeDismissed(event.slug);
    setOpen(false);
  }, [event.slug]);

  const visible = open && active;

  // Focus management, Escape to close, focus trap and scroll lock while open.
  useEffect(() => {
    if (!visible) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      lastFocus.current?.focus?.();
    };
  }, [visible, close]);

  const facts = [
    { icon: Calendar, text: event.dateLabel, short: `${event.dateLabelShort} 2026`, sub: event.dayRangeLabel },
    { icon: Clock, text: event.timeLabel, sub: "Every day" },
    { icon: Users, text: event.ageLabel, sub: "Age group" },
    { icon: Star, text: `${event.sessions.length} sessions`, sub: "One every day" },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="event-popup"
          className="fixed inset-0 z-[100] flex items-end justify-center bg-[rgba(40,32,22,.55)] backdrop-blur-[3px] sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-popup-title"
            aria-describedby="event-popup-desc"
            className="relative grid max-h-[90vh] w-full overflow-y-auto rounded-t-3xl bg-[#FFFBF4] text-foreground shadow-[0_30px_80px_-20px_rgba(30,24,16,.5)] sm:max-w-[860px] sm:grid-cols-[330px_1fr] sm:overflow-hidden sm:rounded-[26px]"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <div aria-hidden className="candy-stripe absolute inset-x-0 top-0 z-10 h-2" />
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label={`Close ${event.name} popup`}
              className="absolute right-3 top-3 z-20 flex size-10 items-center justify-center rounded-full bg-white text-foreground shadow-md transition hover:scale-105 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary sm:right-3.5 sm:top-3.5"
            >
              <X className="size-5" aria-hidden />
            </button>

            {/* Art panel (desktop) / header band (mobile) */}
            <div className="relative flex items-center gap-3 overflow-hidden bg-[radial-gradient(120%_80%_at_50%_110%,var(--pine-light),var(--pine)_55%,var(--pine-dark))] px-5 pb-5 pt-7 text-background sm:flex-col sm:items-stretch sm:justify-between sm:px-6 sm:py-7">
              <div aria-hidden className="snow-dots absolute inset-0 opacity-25" />
              <PineTree className="relative order-first h-20 w-auto shrink-0 sm:order-none sm:mx-auto sm:mt-6 sm:h-auto sm:w-[250px] sm:max-w-full" />
              <div className="relative sm:order-first">
                <span className="inline-block rounded-full bg-xmas-red px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.12em] text-background sm:text-xs">
                  {event.kicker}
                </span>
                <p className="mt-1.5 text-[22px] font-bold leading-tight text-white sm:hidden">{event.name}</p>
              </div>
              <div className="relative hidden justify-center gap-1.5 sm:flex" aria-hidden>
                {event.sessions.map((s) => {
                  const [d, m] = s.date.split(" ");
                  return (
                    <span
                      key={s.day}
                      className="flex size-11 flex-col items-center justify-center rounded-xl border border-white/25 bg-white/10 text-[10px] font-semibold leading-tight"
                    >
                      {m}
                      <b className="text-base">{d}</b>
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Details */}
            <div className="px-5 pb-6 pt-4 sm:px-8 sm:pb-7 sm:pt-8">
              <EventLogos event={event} className="mb-2 sm:mb-3" logoClassName="h-7 sm:h-9" />
              <span className="mb-1 hidden rounded-full bg-[#F7E7E4] px-2.5 py-1 text-xs font-bold uppercase tracking-[.06em] text-xmas-red sm:inline-flex">
                {event.sessionsLabel}
              </span>
              <h2 id="event-popup-title" className="hidden text-[38px] font-bold leading-[1.05] tracking-tight text-pine-dark sm:my-1.5 sm:block">
                {event.name}
              </h2>
              <p id="event-popup-desc" className="mb-3 text-[15px] font-medium text-muted-foreground sm:mb-1 sm:text-base">
                <span className="sr-only">{event.name}: </span>
                {event.tagline}
              </p>
              <p className="mb-4 hidden text-sm font-bold sm:block">{event.organizers.map((o) => o.name).join(" × ")}</p>

              <ul className="mb-3 grid grid-cols-2 gap-x-3 gap-y-2.5 sm:mb-4 sm:gap-x-5">
                {facts.map(({ icon: Icon, text, short, sub }) => (
                  <li key={text} className="flex items-center gap-2 text-[13.5px] font-semibold leading-tight sm:items-start sm:gap-2.5 sm:text-[14.5px]">
                    <span className="flex size-[26px] shrink-0 items-center justify-center rounded-lg bg-[#EEF3EF] text-pine sm:size-[30px]">
                      <Icon className="size-3.5 sm:size-4" aria-hidden />
                    </span>
                    <span>
                      {short ? (
                        <>
                          <span className="sm:hidden">{short}</span>
                          <span className="hidden sm:inline">{text}</span>
                        </>
                      ) : (
                        text
                      )}
                      <small className="hidden text-xs font-semibold text-muted-foreground sm:block">{sub}</small>
                    </span>
                  </li>
                ))}
                <li className="col-span-2 flex items-center gap-2 text-[13.5px] font-semibold leading-tight sm:items-start sm:gap-2.5 sm:text-[14.5px]">
                  <span className="flex size-[26px] shrink-0 items-center justify-center rounded-lg bg-[#EEF3EF] text-pine sm:size-[30px]">
                    <MapPin className="size-3.5 sm:size-4" aria-hidden />
                  </span>
                  <span>
                    {event.venue.name}, {event.venue.address}
                    <small className="block text-xs font-semibold text-muted-foreground">{event.venue.city}</small>
                  </span>
                </li>
              </ul>

              <div className="mb-3 flex items-center justify-between gap-3 rounded-2xl border border-border bg-background px-4 py-2.5 sm:mb-4 sm:py-3">
                <p className="whitespace-nowrap text-2xl font-bold leading-none text-xmas-red sm:text-[30px]">
                  {formatPrice(event.price.amount)}
                  <span className="ml-1 text-[13px] font-semibold text-foreground sm:text-sm">{event.price.unit}</span>
                </p>
                <p className="text-right text-xs font-semibold text-muted-foreground sm:text-[13px]">{event.price.note}</p>
              </div>

              <div className="grid gap-2 sm:gap-2.5">
                <WhatsAppCTA event={event} serverNow={serverNow} onClick={close} className="w-full" />
                <div className="flex items-center justify-between gap-3.5">
                  <Link
                    href={getEventPath(event)}
                    onClick={close}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-pine px-4 py-3 text-[15px] font-bold text-pine transition hover:bg-pine hover:text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/60 sm:text-base"
                  >
                    <span className="sm:hidden">Explore the camp</span>
                    <span className="hidden sm:inline">Explore the {event.sessions.length}-Day Camp</span>
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                  <a
                    href={event.venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap border-b-2 border-primary pb-0.5 text-sm font-bold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-[15px]"
                  >
                    <Navigation className="size-4" aria-hidden />
                    Get Directions
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
