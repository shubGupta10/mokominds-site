import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const WHATSAPP_NUMBER = "+91 866 061 4415";
const WHATSAPP_URL =
  "https://wa.me/918660614415?text=Hi%20Moko%20Minds!%20I%27d%20like%20to%20learn%20more%20about%20your%20programs.";

export function ContactDetails() {
  return (
    <div className="flex flex-col h-full justify-between gap-10">
      <div className="flex flex-col gap-6">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
          Other Ways to Connect
        </h2>

        {/* Contact Info Rows */}
        <div className="flex flex-col divide-y divide-border">
          <a
            href="mailto:info@mokominds.com"
            className="flex items-center gap-3.5 py-4 first:pt-0 text-foreground hover:text-primary transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
          >
            <span className="size-9 rounded-lg bg-background shadow-sm flex items-center justify-center shrink-0 text-foreground group-hover:text-primary transition-colors">
              <Mail className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="text-sm sm:text-base font-medium">info@mokominds.com</span>
          </a>

          <a
            href="tel:+918660614415"
            className="flex items-center gap-3.5 py-4 text-foreground hover:text-primary transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
          >
            <span className="size-9 rounded-lg bg-background shadow-sm flex items-center justify-center shrink-0 text-foreground group-hover:text-primary transition-colors">
              <Phone className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="text-sm sm:text-base font-medium">{WHATSAPP_NUMBER}</span>
          </a>

          <div className="flex items-center gap-3.5 py-4 last:pb-0 text-foreground">
            <span className="size-9 rounded-lg bg-background shadow-sm flex items-center justify-center shrink-0 text-foreground">
              <MapPin className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="text-sm sm:text-base font-medium">Bengaluru, India</span>
          </div>
        </div>

        {/* WhatsApp CTA */}
        <div className="pt-2 flex flex-col items-center gap-2.5">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "w-full h-12 rounded-xl gap-2.5 text-base font-bold border-0 bg-background text-foreground shadow-sm hover:bg-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary select-none"
            )}
          >
            <FaWhatsapp className="size-5 shrink-0 fill-[#25D366]" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>
          <p className="text-xs font-medium text-foreground text-center">
            Direct WhatsApp: <span className="font-semibold">{WHATSAPP_NUMBER}</span>
          </p>
        </div>
      </div>

      {/* Follow Us & FAQ */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
            Follow Us
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <a
              href="https://in.linkedin.com/in/monia-jain-398042195"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="h-12 rounded-xl bg-background shadow-sm hover:bg-white hover:shadow-md flex items-center justify-center gap-2 text-sm font-semibold text-foreground transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary select-none"
            >
              <FaLinkedin className="size-4 shrink-0" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://www.instagram.com/mokominds_/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="h-12 rounded-xl bg-background shadow-sm hover:bg-white hover:shadow-md flex items-center justify-center gap-2 text-sm font-semibold text-foreground transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary select-none"
            >
              <FaInstagram className="size-4 shrink-0" aria-hidden="true" />
              <span>Instagram</span>
            </a>
          </div>
        </div>

        <Link
          href="/#faq"
          className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-foreground hover:text-primary transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
        >
          <span>Quick question? Browse our FAQ</span>
          <ArrowRight className="size-4 shrink-0 group-hover:translate-x-0.5 transition-transform" strokeWidth={2} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
