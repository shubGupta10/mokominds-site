import { EVENTS, type SiteEvent } from "@/lib/events";

export const EVENT_TIMEZONE = "Asia/Kolkata";

const ms = (iso: string) => Date.parse(iso);

/**
 * Request/revalidation time for server components. Client components switch to
 * the browser clock after hydration (see components/events/useNow.ts).
 */
export function currentTime(): number {
  return Date.now();
}

/** Event exists publicly (detail page renders, also after it ends). */
export function getPublishedEvents(): SiteEvent[] {
  return EVENTS.filter((e) => e.published);
}

export function getEventBySlug(slug: string): SiteEvent | undefined {
  return getPublishedEvents().find((e) => e.slug === slug);
}

export function isExpired(event: SiteEvent, now: number = Date.now()): boolean {
  return now >= ms(event.expiresAt);
}

/** Popup + homepage banner may show. Cancelled and expired events never promote. */
export function isPromotable(event: SiteEvent, now: number = Date.now()): boolean {
  return event.published && event.featured && event.status !== "cancelled" && !isExpired(event, now);
}

export function isRegistrationOpen(event: SiteEvent, now: number = Date.now()): boolean {
  if (event.status !== "scheduled" || isExpired(event, now)) return false;
  const closes = event.registrationClosesAt ?? event.expiresAt;
  return now < ms(closes);
}

export type RegistrationState = "open" | "closed" | "sold-out" | "cancelled" | "past";

export function getRegistrationState(event: SiteEvent, now: number = Date.now()): RegistrationState {
  if (event.status === "cancelled") return "cancelled";
  if (isExpired(event, now)) return "past";
  if (event.status === "sold-out") return "sold-out";
  return isRegistrationOpen(event, now) ? "open" : "closed";
}

/** The soonest promotable featured event, or undefined (homepage then stays original). */
export function getFeaturedEvent(now: number = Date.now()): SiteEvent | undefined {
  return getPublishedEvents()
    .filter((e) => isPromotable(e, now))
    .sort((a, b) => ms(a.startsAt) - ms(b.startsAt))[0];
}

export function getWhatsAppUrl(event: SiteEvent): string {
  return `https://wa.me/${event.contact.whatsapp}?text=${encodeURIComponent(event.whatsappMessage)}`;
}

export function formatPrice(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function getEventPath(event: SiteEvent): string {
  return `/events/${event.slug}`;
}
