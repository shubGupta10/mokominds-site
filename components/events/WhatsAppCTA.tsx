"use client";

import { FaWhatsapp } from "react-icons/fa6";
import type { SiteEvent } from "@/lib/events";
import { getRegistrationState, getWhatsAppUrl, telHref, type RegistrationState } from "@/lib/event-utils";
import { cn } from "@/lib/utils";
import { useNow } from "./useNow";

const CLOSED_LABEL: Record<Exclude<RegistrationState, "open">, string> = {
  closed: "Registrations closed",
  "sold-out": "Sold out",
  cancelled: "Event cancelled",
  past: "This event has ended",
};

/**
 * Register via WhatsApp. Opens wa.me with the event's prefilled message; the
 * visitor still has to press send, so nothing here confirms a registration.
 * When registration is not open the button renders disabled with the reason.
 */
export function WhatsAppCTA({
  event,
  serverNow,
  label = "Register via WhatsApp",
  shortLabel,
  className,
  variant = "pine",
  onClick,
}: {
  event: SiteEvent;
  serverNow: number;
  label?: string;
  /** Optional shorter label for small screens */
  shortLabel?: string;
  className?: string;
  variant?: "pine" | "cream";
  onClick?: () => void;
}) {
  const now = useNow(serverNow);
  const state = getRegistrationState(event, now);
  const base =
    "inline-flex items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-base font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/60";

  if (state !== "open") {
    return (
      <span
        className={cn(base, "cursor-not-allowed bg-muted text-muted-foreground", className)}
      >
        {CLOSED_LABEL[state]}
      </span>
    );
  }

  return (
    <a
      href={getWhatsAppUrl(event)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={cn(
        base,
        variant === "pine"
          ? "bg-pine text-white shadow-[0_8px_20px_-8px_rgba(36,82,60,.55)] hover:bg-pine-dark motion-safe:hover:-translate-y-px"
          : "bg-background text-pine-dark hover:bg-white",
        className,
      )}
    >
      <FaWhatsapp className="size-5 shrink-0" aria-hidden />
      {shortLabel ? (
        <>
          <span className="sm:hidden">{shortLabel}</span>
          <span className="hidden sm:inline">{label}</span>
        </>
      ) : (
        <span>{label}</span>
      )}
      <span className="sr-only">(opens WhatsApp)</span>
    </a>
  );
}

/** Fallback when WhatsApp is unavailable: plain call/text numbers. */
export function ContactFallback({ event, className }: { event: SiteEvent; className?: string }) {
  return (
    <p className={cn("text-sm text-muted-foreground", className)}>
      WhatsApp not working? Call or text{" "}
      {event.contact.phones.map((p, i) => (
        <span key={p}>
          {i > 0 && " or "}
          <a href={telHref(p)} className="font-bold text-foreground underline-offset-2 hover:underline">
            {p}
          </a>
        </span>
      ))}
    </p>
  );
}
