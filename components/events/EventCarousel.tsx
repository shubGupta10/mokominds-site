"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { EventSession } from "@/lib/events";
import { cn } from "@/lib/utils";

const FALLBACK_BG = [
  "from-pine-light to-pine-dark",
  "from-[#C4483F] to-[#8E2C26]",
  "from-[#C99A43] to-[#8E6A26]",
  "from-[#3E7D5A] to-pine-dark",
  "from-xmas-red to-[#C99A43]",
];

function SessionCard({ session, index }: { session: EventSession; index: number }) {
  const [failed, setFailed] = useState(false);
  const label = `Day ${Number(session.day)}, ${session.weekday} ${session.date}: ${session.title} (${session.theme})`;

  return (
    <figure className="relative aspect-[3/4] overflow-hidden rounded-[20px] shadow-[0_14px_30px_-18px_rgba(60,40,20,.6)]">
      {/* Branded fallback: always rendered underneath, visible if the image fails */}
      <div
        className={cn(
          "absolute inset-0 flex flex-col justify-between bg-gradient-to-br p-5 text-background",
          FALLBACK_BG[index % FALLBACK_BG.length],
        )}
        aria-hidden={!failed}
      >
        <p className="text-xs font-bold tracking-[.12em] text-primary">
          DAY <b className="block text-5xl leading-none tracking-normal text-background">{session.day}</b>
        </p>
        <div>
          <p className="text-sm font-bold">
            {session.weekday}, {session.date}
          </p>
          <p className="text-2xl font-bold leading-tight">{session.title}</p>
          <p className="mt-1 text-sm font-semibold opacity-85">{session.theme}</p>
        </div>
      </div>
      {!failed && (
        <Image
          src={session.image}
          alt={label}
          fill
          sizes="(max-width: 640px) 236px, 262px"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      )}
      <figcaption className="sr-only">{label}</figcaption>
    </figure>
  );
}

/** Swipeable, chronological day-by-day carousel (scroll-snap, arrows on desktop, dots). */
export function EventCarousel({ sessions }: { sessions: EventSession[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const left = el.scrollLeft;
    let idx = 0;
    items.forEach((item, i) => {
      if (item.offsetLeft - el.offsetLeft <= left + 20) idx = i;
    });
    const atEnd = left + el.clientWidth >= el.scrollWidth - 4;
    setActive(atEnd ? items.length - 1 : idx);
    setEdges({ start: left <= 4, end: atEnd });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const frame = requestAnimationFrame(update);
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollToIndex = (i: number) => {
    const el = trackRef.current;
    const item = el?.children[i] as HTMLElement | undefined;
    if (!el || !item) return;
    el.scrollTo({ left: item.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  const step = (dir: 1 | -1) => scrollToIndex(Math.min(sessions.length - 1, Math.max(0, active + dir)));

  return (
    <div>
      <div className="mb-5 hidden justify-end gap-2.5 sm:flex">
        {([-1, 1] as const).map((dir) => {
          const disabled = dir < 0 ? edges.start : edges.end;
          const Icon = dir < 0 ? ChevronLeft : ChevronRight;
          return (
            <button
              key={dir}
              type="button"
              onClick={() => step(dir)}
              disabled={disabled}
              aria-label={dir < 0 ? "Previous day" : "Next day"}
              className="flex size-11 items-center justify-center rounded-full border-2 border-pine text-pine transition hover:bg-pine hover:text-white disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/60"
            >
              <Icon className="size-5" aria-hidden />
            </button>
          );
        })}
      </div>

      <ul
        ref={trackRef}
        className="no-scrollbar -mr-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 sm:mr-0 sm:gap-[18px]"
        aria-label="Camp days"
        tabIndex={0}
      >
        {sessions.map((s, i) => (
          <li key={s.day} className="w-[236px] shrink-0 snap-start sm:w-[262px]">
            <SessionCard session={s} index={i} />
          </li>
        ))}
      </ul>

      <div className="mt-5 flex justify-center gap-2" role="tablist" aria-label="Choose a day">
        {sessions.map((s, i) => (
          <button
            key={s.day}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Day ${Number(s.day)}: ${s.title}`}
            onClick={() => scrollToIndex(i)}
            className={cn(
              "h-2 rounded-full transition-all",
              i === active ? "w-6 bg-pine" : "w-2 bg-[#D9CDB6] hover:bg-muted-foreground",
            )}
          />
        ))}
      </div>
    </div>
  );
}
