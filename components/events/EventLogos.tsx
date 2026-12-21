import Image from "next/image";
import type { SiteEvent } from "@/lib/events";
import { cn } from "@/lib/utils";

/** Organizer logos ("Moko Minds × Peepal Tree"), falling back to names. */
export function EventLogos({
  event,
  className,
  logoClassName,
  boxed = false,
}: {
  event: SiteEvent;
  className?: string;
  logoClassName?: string;
  boxed?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      {event.organizers.map((org, i) => (
        <span key={org.name} className="flex items-center gap-2.5">
          {i > 0 && <span aria-hidden className="text-sm font-bold opacity-60">×</span>}
          {org.logo ? (
            <span className={cn(boxed && "flex h-12 items-center rounded-xl bg-background px-3")}>
              <Image
                src={org.logo}
                alt={org.name}
                width={160}
                height={80}
                className={cn("h-8 w-auto object-contain", logoClassName)}
              />
            </span>
          ) : (
            <span className="text-sm font-bold">{org.name}</span>
          )}
        </span>
      ))}
    </div>
  );
}
