import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { currentTime, formatPrice, getEventPath, getPublishedEvents, isExpired } from "@/lib/event-utils";
import type { SiteEvent } from "@/lib/events";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Events",
  description: "Holiday camps, workshops and family events by Moko Minds in Bengaluru.",
  alternates: { canonical: `${siteConfig.url}/events` },
};

export const revalidate = 300;

function EventCard({ event, past }: { event: SiteEvent; past?: boolean }) {
  return (
    <Link
      href={getEventPath(event)}
      className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-white transition hover:-translate-y-0.5 hover:shadow-card focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/60 sm:flex-row"
    >
      <div className="relative aspect-[1200/630] w-full shrink-0 bg-pine sm:w-[360px]">
        <Image src={event.ogImage} alt="" fill sizes="(max-width: 640px) 100vw, 360px" className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col justify-center gap-1.5 p-5 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[.12em] text-xmas-red">
          {past ? "Past event" : event.status === "cancelled" ? "Cancelled" : event.status === "sold-out" ? "Sold out" : "Upcoming"}
          {" · "}
          {event.dateLabel}
        </p>
        <h2 className="text-2xl font-bold text-pine-dark">{event.name}</h2>
        <p className="text-base font-medium text-muted-foreground">{event.tagline}</p>
        <p className="text-sm font-semibold">
          {event.timeLabel} · {event.ageLabel} · {event.venue.name}, {event.venue.address}
        </p>
        <p className="mt-2 inline-flex items-center gap-2 font-bold text-pine">
          {past ? "View details" : `${formatPrice(event.price.amount)} ${event.price.unit} · View details`}
          <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
        </p>
      </div>
    </Link>
  );
}

export default function EventsPage() {
  const now = currentTime();
  const events = getPublishedEvents().sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
  const upcoming = events.filter((e) => !isExpired(e, now));
  const past = events.filter((e) => isExpired(e, now)).reverse();

  return (
    <div className="bg-background pb-20 pt-28 md:pt-36">
      <Container className="max-w-[1180px]">
        <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">Events</h1>
        <p className="mb-10 mt-3 max-w-xl text-lg text-muted-foreground">
          Holiday camps, workshops and family days where children learn by doing.
        </p>

        <section aria-labelledby="upcoming" className="mb-14">
          <h2 id="upcoming" className="mb-5 text-2xl font-bold">
            Upcoming
          </h2>
          {upcoming.length ? (
            <div className="grid gap-5">
              {upcoming.map((e) => (
                <EventCard key={e.slug} event={e} />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-border p-6 text-muted-foreground">
              No upcoming events right now. Follow us on Instagram or{" "}
              <Link href="/contact" className="font-bold text-foreground underline">
                get in touch
              </Link>{" "}
              to hear about the next one.
            </p>
          )}
        </section>

        {past.length > 0 && (
          <section aria-labelledby="past">
            <h2 id="past" className="mb-5 text-2xl font-bold">
              Past events
            </h2>
            <div className="grid gap-5">
              {past.map((e) => (
                <EventCard key={e.slug} event={e} past />
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}
