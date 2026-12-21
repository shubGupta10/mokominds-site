import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, ChevronRight, Clock, MapPin, Navigation, Star, Users } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EventCarousel } from "@/components/events/EventCarousel";
import { EventLogos } from "@/components/events/EventLogos";
import { RegistrationNotice, StatusBadge } from "@/components/events/RegistrationNotice";
import { StickyRegisterBar } from "@/components/events/StickyRegisterBar";
import { ContactFallback, WhatsAppCTA } from "@/components/events/WhatsAppCTA";
import { currentTime, formatPrice, getEventBySlug, getPublishedEvents } from "@/lib/event-utils";
import { siteConfig } from "@/lib/site";

// Unknown slugs return the site's 404 page.
export const dynamicParams = false;
// Re-render periodically so registration state follows the clock on cached pages.
export const revalidate = 300;

export function generateStaticParams() {
  return getPublishedEvents().map((e) => ({ slug: e.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return {};
  const title = `${event.name}: ${event.dateLabelShort}, ${event.venue.address}`;
  const description = `${event.tagline} ${event.organizers.map((o) => o.name).join(" × ")}. ${event.dateLabel}, ${event.timeLabel}, ${event.ageLabel.toLowerCase()}. ${formatPrice(event.price.amount)} ${event.price.unit} for the complete camp.`;
  const url = `${siteConfig.url}/events/${event.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: event.name,
      description,
      images: [{ url: event.ogImage, width: 1200, height: 630, alt: event.name }],
    },
    twitter: { card: "summary_large_image", title: event.name, description, images: [event.ogImage] },
  };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();
  const now = currentTime();

  const facts = [
    { icon: Calendar, text: event.dateLabel, sub: event.dayRangeLabel },
    { icon: Clock, text: event.timeLabel, sub: "Every day, IST" },
    { icon: Users, text: event.ageLabel, sub: "Age group" },
    { icon: Star, text: `${event.sessions.length} sessions`, sub: `One camp, ${event.sessions.length} themed mornings` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    description: event.description,
    startDate: event.startsAt,
    endDate: event.endsAt,
    eventStatus:
      event.status === "cancelled" ? "https://schema.org/EventCancelled" : "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: event.venue.name,
      address: `${event.venue.address}, ${event.venue.city}, India`,
    },
    image: [`${siteConfig.url}${event.ogImage}`],
    organizer: event.organizers.map((o) => ({ "@type": "Organization", name: o.name })),
    offers: {
      "@type": "Offer",
      price: event.price.amount,
      priceCurrency: "INR",
      url: `${siteConfig.url}/events/${event.slug}`,
      availability: event.status === "sold-out" ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
    },
  };

  return (
    <div className="flex flex-col bg-background pb-16 pt-24 md:pt-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Container className="max-w-[1180px]">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1 text-sm font-semibold text-muted-foreground">
          <Link href="/events" className="hover:text-foreground">
            Events
          </Link>
          <ChevronRight className="size-3.5" aria-hidden />
          <span className="text-foreground" aria-current="page">
            {event.name}
          </span>
        </nav>

        {/* Hero */}
        <section className="relative grid gap-6 overflow-hidden rounded-3xl bg-[radial-gradient(120%_120%_at_85%_120%,var(--pine-light),var(--pine)_50%,var(--pine-dark))] px-5 pb-6 pt-8 text-background md:grid-cols-[1fr_380px] md:gap-9 md:rounded-[30px] md:p-11 md:pt-12">
          <div aria-hidden className="snow-dots absolute inset-0 opacity-20" />
          <div aria-hidden className="candy-stripe absolute inset-x-0 top-0 h-3" />
          <div className="relative">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-block rounded-full bg-xmas-red px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.12em] text-background md:text-xs">
                Holiday camp · {event.venue.city}
                <span className="hidden md:inline"> · {event.sessionsLabel}</span>
              </span>
              <StatusBadge event={event} serverNow={now} />
            </div>
            <h1 className="mb-3 mt-3 text-4xl font-bold leading-[1.02] tracking-tight text-white md:text-[56px]">
              {event.name}
            </h1>
            <p className="mb-5 text-base font-medium text-background/90 md:text-[19px]">{event.tagline}</p>
            <EventLogos event={event} boxed className="mb-5 md:mb-6" logoClassName="h-7 md:h-8" />

            <ul className="grid grid-cols-2 gap-2 md:gap-3">
              {facts.map(({ icon: Icon, text, sub }) => (
                <li
                  key={text}
                  className="flex flex-col items-start gap-2 rounded-2xl border border-white/15 bg-white/[.08] p-2.5 text-[13.5px] font-bold md:flex-row md:items-center md:gap-3 md:px-3.5 md:py-3 md:text-[15.5px]"
                >
                  <span className="flex size-[30px] shrink-0 items-center justify-center rounded-lg bg-white/15">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <span>
                    {text}
                    <small className="block text-[11.5px] font-semibold opacity-70 md:text-xs">{sub}</small>
                  </span>
                </li>
              ))}
              <li className="col-span-2 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[.08] p-2.5 text-[13.5px] font-bold md:px-3.5 md:py-3 md:text-[15.5px]">
                <span className="flex size-[30px] shrink-0 items-center justify-center rounded-lg bg-white/15">
                  <MapPin className="size-4" aria-hidden />
                </span>
                <span>
                  {event.venue.name}, {event.venue.address}
                  <small className="block text-[11.5px] font-semibold opacity-70 md:text-xs">{event.venue.city}</small>
                </span>
              </li>
            </ul>
          </div>

          <aside className="relative self-start rounded-3xl bg-[#FFFBF4] p-5 text-foreground shadow-[0_24px_50px_-24px_rgba(0,0,0,.5)] md:p-6">
            <p className="text-xs font-bold uppercase tracking-[.08em] text-xmas-red">Camp fee</p>
            <p className="mb-1 mt-1.5 text-[38px] font-bold leading-none text-xmas-red md:text-[46px]">
              {formatPrice(event.price.amount)}{" "}
              <span className="text-base font-semibold text-foreground">{event.price.unit}</span>
            </p>
            <p className="mb-4 text-sm font-semibold text-muted-foreground">{event.price.note}</p>
            <RegistrationNotice event={event} serverNow={now} className="mb-3" />
            <div className="grid gap-2.5">
              <WhatsAppCTA event={event} serverNow={now} className="w-full" />
              <a
                href={event.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-pine px-5 py-3 text-base font-bold text-pine transition hover:bg-pine hover:text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/60"
              >
                <Navigation className="size-4" aria-hidden />
                Get Directions
              </a>
            </div>
            <p className="mt-3 text-xs font-medium leading-relaxed text-muted-foreground">
              Opening WhatsApp does not book a seat. Send the message and we will reply with availability and payment
              details.
            </p>
            <ContactFallback event={event} className="mt-4 border-t border-dashed border-border pt-3.5 text-[13px] font-semibold" />
          </aside>
        </section>

        {/* About */}
        <section className="mt-14 max-w-[780px]" aria-labelledby="about-camp">
          {event.subtitle && (
            <p className="text-xs font-bold uppercase tracking-[.14em] text-xmas-red">{event.subtitle}</p>
          )}
          <h2 id="about-camp" className="mb-2 mt-1.5 text-[26px] font-bold text-pine-dark md:text-[34px]">
            About the camp
          </h2>
          <p className="text-base font-medium leading-relaxed md:text-lg">{event.description}</p>
        </section>

        {/* Sessions */}
        <section className="mt-14" aria-labelledby="camp-days">
          <span aria-hidden className="mb-3.5 block h-1.5 w-11 rounded bg-xmas-red" />
          <h2 id="camp-days" className="text-[26px] font-bold text-pine-dark md:text-[34px]">
            {event.sessions.length} days, {event.sessions.length} sessions
          </h2>
          <p className="mb-2 text-base font-medium text-muted-foreground sm:-mb-10">
            One camp, {event.sessions.length} themed mornings. Swipe to see each day.
          </p>
          <EventCarousel sessions={event.sessions} />
        </section>

        {/* Venue + how it works */}
        <section className="mt-14 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-white p-6 md:p-7">
            <h2 className="mb-1.5 flex items-center gap-2.5 text-[22px] font-bold text-pine-dark">
              <span aria-hidden className="size-2.5 rounded-full bg-xmas-red" />
              Venue
            </h2>
            <address className="mb-5 text-[17px] font-semibold not-italic leading-relaxed">
              {event.venue.name}, {event.venue.address}
              <br />
              {event.venue.city}
            </address>
            <a
              href={event.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-pine px-5 py-3 text-base font-bold text-pine transition hover:bg-pine hover:text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/60"
            >
              <Navigation className="size-4" aria-hidden />
              Get Directions
            </a>
          </div>
          <div className="rounded-3xl border border-border bg-white p-6 md:p-7">
            <h2 className="mb-1.5 flex items-center gap-2.5 text-[22px] font-bold text-pine-dark">
              <span aria-hidden className="size-2.5 rounded-full bg-xmas-red" />
              How registration works
            </h2>
            <ol className="mt-2 grid gap-3.5">
              {[
                ["Tap Register via WhatsApp", "A message with the camp details is ready. You press send."],
                ["We reply on WhatsApp", "We confirm availability for your child and share payment details."],
                ["Pay and your seat is booked", `${formatPrice(event.price.amount)} ${event.price.unit} covers all ${event.sessions.length} days.`],
              ].map(([title, sub], i) => (
                <li key={title} className="flex gap-3.5 text-[15.5px] font-semibold leading-snug">
                  <b className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#F7E7E4] text-[15px] text-xmas-red">
                    {i + 1}
                  </b>
                  <span>
                    {title}
                    <small className="block text-[13.5px] font-medium text-muted-foreground">{sub}</small>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </Container>
      <StickyRegisterBar event={event} serverNow={now} />
    </div>
  );
}
