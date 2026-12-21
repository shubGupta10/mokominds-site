/**
 * Central event configuration.
 *
 * Every promotion on the site (homepage popup, homepage banner, /events pages,
 * sitemap, SEO metadata) reads from this file. To run a new event, add an entry
 * to `EVENTS`; to change a price, date or status, edit it here only.
 *
 * All times are Asia/Kolkata (IST, UTC+05:30) and must be written as ISO strings
 * with an explicit "+05:30" offset.
 */

export type EventStatus = "scheduled" | "sold-out" | "cancelled";

export interface EventSession {
  /** "01" … "05" */
  day: string;
  /** Short display date, e.g. "23 Dec" */
  date: string;
  /** Short weekday, e.g. "Wed" */
  weekday: string;
  title: string;
  theme: string;
  /** Path under /public */
  image: string;
}

export interface EventContact {
  /** Digits only with country code, used for wa.me links, e.g. "918660614415" */
  whatsapp: string;
  /** Human-readable numbers shown as a fallback */
  phones: string[];
}

export interface SiteEvent {
  slug: string;
  name: string;
  /** Story / programme name */
  subtitle?: string;
  /** Short label on promotions, e.g. "Bengaluru · Dec 2026" */
  kicker: string;
  tagline: string;
  description: string;
  organizers: { name: string; shortName?: string; logo?: string }[];
  status: EventStatus;
  featured: boolean;
  published: boolean;

  /** Logic fields (ISO, +05:30) */
  startsAt: string;
  endsAt: string;
  /** After this moment the popup, banner and registration switch off. */
  expiresAt: string;
  /** Registration closes at this moment (defaults to expiresAt). */
  registrationClosesAt?: string;

  /** Display fields */
  dateLabel: string;
  dateLabelShort: string;
  dayRangeLabel: string;
  timeLabel: string;
  ageLabel: string;
  sessionsLabel: string;

  venue: {
    name: string;
    address: string;
    city: string;
    mapsUrl: string;
  };

  price: {
    /** Amount in INR for the complete event, per child */
    amount: number;
    unit: string;
    note: string;
  };

  contact: EventContact;
  /** Prefilled WhatsApp message (plain text, encoded at runtime) */
  whatsappMessage: string;
  sessions: EventSession[];
  /** Social share image under /public */
  ogImage: string;
  cancellationNotice?: string;
}

const CHRISTMAS_DIR = "/images/events/christmas-camp-2026";

export const EVENTS: SiteEvent[] = [
  {
    slug: "christmas-camp-2026",
    name: "Christmas Camp 2026",
    subtitle: "The Tale of Pine Tree",
    kicker: "Bengaluru · Dec 2026",
    tagline: "Five days of discovery, creativity and Christmas magic!",
    description:
      "The Tale of Pine Tree is a 5-day Christmas-themed camp for children aged 3–8 years, filled with fun, creativity and hands-on experiences. Through storytelling, Christmas crafts, games and imaginative activities, children will explore the magic of Christmas in a playful way.",
    organizers: [
      { name: "Moko Minds", logo: "/images/events/moko-minds-logo.png" },
      { name: "Peepal Tree Preschool", shortName: "Peepal Tree", logo: `${CHRISTMAS_DIR}/peepal-tree-logo.png` },
    ],
    status: "scheduled",
    featured: true,
    published: true,

    startsAt: "2026-12-23T10:30:00+05:30",
    endsAt: "2026-12-27T12:30:00+05:30",
    expiresAt: "2026-12-27T12:30:00+05:30",
    registrationClosesAt: "2026-12-22T20:00:00+05:30",

    dateLabel: "23–27 December 2026",
    dateLabelShort: "23–27 Dec",
    dayRangeLabel: "Wednesday to Sunday",
    timeLabel: "10:30 AM – 12:30 PM",
    ageLabel: "Ages 3–8 years",
    sessionsLabel: "5 Days · 5 Sessions",

    venue: {
      name: "Peepal Tree Preschool",
      address: "Jayanagar, 4th Block",
      city: "Bengaluru",
      mapsUrl: "https://share.google/7aWsIl4RYX62ieJjE",
    },

    price: {
      amount: 1199,
      unit: "per child",
      note: "For the complete 5-day camp.",
    },

    contact: {
      whatsapp: "918660614415",
      phones: ["+91 86606 14415", "+91 90356 98283"],
    },
    whatsappMessage:
      "Hi Moko Minds! I'd like to register my child for Christmas Camp 2026, from 23–27 December at Peepal Tree Preschool, Jayanagar, 4th Block.\n\nI understand the fee is ₹1,199 per child for the complete five-day camp. Please share the availability and payment details.\n\nThank you!",

    sessions: [
      { day: "01", date: "23 Dec", weekday: "Wed", title: "Discover the Pine", theme: "Nature & Exploration", image: `${CHRISTMAS_DIR}/day-01.jpg` },
      { day: "02", date: "24 Dec", weekday: "Thu", title: "Build Your Tree", theme: "Engineering & Design", image: `${CHRISTMAS_DIR}/day-02.jpg` },
      { day: "03", date: "25 Dec", weekday: "Fri", title: "Ornament Studio", theme: "Art & Creativity", image: `${CHRISTMAS_DIR}/day-03.jpg` },
      { day: "04", date: "26 Dec", weekday: "Sat", title: "Light Up Christmas", theme: "Science & Storytelling", image: `${CHRISTMAS_DIR}/day-04.jpg` },
      { day: "05", date: "27 Dec", weekday: "Sun", title: "The Christmas Celebrations", theme: "Celebrate & Collaborate", image: `${CHRISTMAS_DIR}/day-05.jpg` },
    ],
    ogImage: `${CHRISTMAS_DIR}/og.jpg`,
  },
];

/* ------------------------------------------------------------------ */
/* Validation: runs when this module loads, so an invalid config fails  */
/* `next build` instead of reaching production.                         */
/* ------------------------------------------------------------------ */

const ISO_IST = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+05:30$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateEvents(events: SiteEvent[]): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();

  for (const e of events) {
    const where = `event "${e.slug || e.name || "?"}"`;
    if (!e.slug || !SLUG.test(e.slug)) errors.push(`${where}: slug must be lowercase-kebab-case`);
    if (seen.has(e.slug)) errors.push(`${where}: duplicate slug`);
    seen.add(e.slug);

    const required: [string, unknown][] = [
      ["name", e.name], ["kicker", e.kicker], ["tagline", e.tagline], ["description", e.description],
      ["dateLabel", e.dateLabel], ["timeLabel", e.timeLabel], ["ageLabel", e.ageLabel],
      ["venue.name", e.venue?.name], ["venue.address", e.venue?.address], ["venue.mapsUrl", e.venue?.mapsUrl],
      ["contact.whatsapp", e.contact?.whatsapp], ["whatsappMessage", e.whatsappMessage], ["ogImage", e.ogImage],
    ];
    for (const [k, v] of required) if (typeof v !== "string" || !v.trim()) errors.push(`${where}: ${k} is required`);

    for (const [k, v] of [["startsAt", e.startsAt], ["endsAt", e.endsAt], ["expiresAt", e.expiresAt], ["registrationClosesAt", e.registrationClosesAt]] as const) {
      if (k === "registrationClosesAt" && v === undefined) continue;
      if (typeof v !== "string" || !ISO_IST.test(v) || Number.isNaN(Date.parse(v))) errors.push(`${where}: ${k} must be ISO with +05:30 offset`);
    }
    if (Date.parse(e.endsAt) < Date.parse(e.startsAt)) errors.push(`${where}: endsAt is before startsAt`);
    if (e.registrationClosesAt && Date.parse(e.registrationClosesAt) > Date.parse(e.expiresAt)) errors.push(`${where}: registrationClosesAt is after expiresAt`);

    if (!/^\d{10,15}$/.test(e.contact?.whatsapp ?? "")) errors.push(`${where}: contact.whatsapp must be digits with country code`);
    if (!e.contact?.phones?.length) errors.push(`${where}: at least one fallback phone is required`);
    if (!(e.price?.amount > 0)) errors.push(`${where}: price.amount must be positive`);
    if (!/^https:\/\//.test(e.venue?.mapsUrl ?? "")) errors.push(`${where}: venue.mapsUrl must be https`);
    if (!e.sessions?.length) errors.push(`${where}: at least one session is required`);
    e.sessions?.forEach((s, i) => {
      if (!s.title || !s.theme || !s.date || !s.image) errors.push(`${where}: session ${i + 1} is incomplete`);
    });
  }

  // Several featured events are allowed; only the soonest active one is promoted.
  return errors;
}

const configErrors = validateEvents(EVENTS);
if (configErrors.length) {
  throw new Error(`Invalid event configuration in lib/events.ts:\n- ${configErrors.join("\n- ")}`);
}
