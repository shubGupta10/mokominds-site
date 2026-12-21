"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Phone } from "lucide-react";
import { Container } from "./Container";
import { Button } from "@/components/ui/Button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "About", href: "/about" },
  { name: "Programs", href: "/programs" },
  { name: "Events", href: "/events" },
  { name: "Gallery", href: "/gallery" },
  { name: "FAQ", href: "/#faq" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const pathname = usePathname();
  
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setIsScrolled(currentScrollY > 10);

      if (currentScrollY > 100) {
        if (currentScrollY > lastScrollY.current + 5) {
          setIsVisible(false); 
        } else if (currentScrollY < lastScrollY.current - 5) {
          setIsVisible(true); 
        }
      } else {
        setIsVisible(true);
      }
      
      lastScrollY.current = currentScrollY;

      const sections = document.querySelectorAll("section[id]");
      let current = "";
      
      sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop <= window.innerHeight / 3) {
          current = `#${section.id}`;
        }
      });

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50) {
        const lastSection = sections[sections.length - 1];
        if (lastSection) {
          current = `#${lastSection.id}`;
        }
      }

      if (current) {
        setActiveHash(current);
      }
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
        !isVisible && "-translate-y-full",
        isScrolled
          ? "bg-background backdrop-blur-md border-b border-border py-3 md:py-4 shadow-sm"
          : "bg-transparent py-4 md:py-6 translate-y-0"
      )}
    >
      <Container>
        <div className="flex items-center justify-between">
          
          {/* Mobile Nav (Left) */}
          <div className="flex-1 md:hidden flex items-center justify-start">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Open menu" className="h-10 w-10 -ml-3 hover:bg-foreground/5" />}>
                <Menu className="size-6 text-foreground" />
              </SheetTrigger>
              <SheetContent side="left" className="w-full sm:max-w-sm border-r p-8">
                <SheetHeader className="mb-12">
                  <SheetTitle className="text-left text-2xl font-extrabold tracking-tight">
                    <Image 
                      src="/mokomind-logo.png" 
                      alt="Moko Minds Logo" 
                      width={160} 
                      height={40} 
                      className="h-10 w-auto object-contain scale-[3] origin-left" 
                    />
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col h-[calc(100vh-140px)] justify-between">
                  <nav className="flex flex-col gap-6" aria-label="Mobile Navigation">
                    {NAV_LINKS.map((link) => {
                      const isActive = 
                        link.href.startsWith("/#") 
                          ? activeHash === link.href.replace("/", "") 
                          : pathname === link.href || pathname.startsWith(`${link.href}/`);

                      return (
                        <Link
                          key={link.name}
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className={cn(
                            "text-xl font-medium transition-colors tracking-wide",
                            isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                          )}
                          aria-current={isActive ? "page" : undefined}
                        >
                          {link.name}
                        </Link>
                      );
                    })}
                  </nav>
                  <div className="pt-8 border-t border-border pb-safe">
                    <Link href="/contact" onClick={() => setIsOpen(false)} tabIndex={-1}>
                      <Button className="w-full h-12 font-bold text-base">
                        Partner With Us
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Logo (Center on mobile, Left on desktop) */}
          <div className="flex-none md:flex-1 flex justify-center md:justify-start">
            <Link 
              href="/" 
              className="group flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
              aria-label="Moko Minds Home"
            >
              <Image 
                src="/mokomind-logo.png" 
                alt="Moko Minds Logo" 
                width={160} 
                height={40} 
                className="h-10 w-auto object-contain transition-all group-hover:opacity-80 scale-[3] origin-center md:origin-left" 
                priority
              />
            </Link>
          </div>

          {/* Desktop Nav (Center) */}
          <nav className="hidden md:flex flex-[2] items-center justify-center gap-8" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = 
                link.href.startsWith("/#") 
                  ? activeHash === link.href.replace("/", "") || (pathname === "/" && link.href === "/#about" && typeof window !== 'undefined' && window.scrollY < 100) // Fallback for top
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "relative py-2 text-base font-medium transition-colors duration-300",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm",
                    isActive 
                      ? "text-primary" 
                      : "text-muted-foreground hover:text-foreground"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-primary rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right side (Phone icon mobile, CTA desktop) */}
          <div className="flex-1 flex items-center justify-end">
            <Link href="/contact" className="md:hidden -mr-3 text-foreground hover:bg-foreground/5 rounded-md transition-colors flex items-center justify-center h-10 w-10" aria-label="Contact">
              <Phone className="size-6" />
            </Link>

            <div className="hidden md:block">
              <Link href="/contact" tabIndex={-1}>
                <Button className="h-12 px-8 font-bold text-base">
                  Partner With Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}
