import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaInstagram, FaLinkedin } from "react-icons/fa6";
import { Container } from "@/components/layout/Container";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border w-full pt-16 pb-8 lg:pt-24 lg:pb-8" aria-labelledby="footer-heading">
      <Container>
        <h2 id="footer-heading" className="sr-only">Footer</h2>
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link href="/" className="mb-6 block hover:opacity-80 transition-opacity" aria-label="Moko Minds Home">
              <Image 
                src="/mokomind-logo.png" 
                alt="Moko Minds Logo" 
                width={160} 
                height={40} 
                className="h-10 w-auto object-contain scale-[2.8] origin-left" 
              />
            </Link>
            <p className="text-muted-foreground text-base leading-relaxed max-w-sm mb-8">
              Partnering with forward-thinking schools to create experiential environments where every child is empowered to thrive.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wider text-foreground uppercase mb-6">Quick Links</h3>
            <ul className="flex flex-col space-y-4">
              {[
                { name: 'About', href: '/#about' },
                { name: 'Programs', href: '/programs' },
                { name: 'Events', href: '/events' },
                { name: 'Gallery', href: '/#gallery' },
                { name: 'FAQ', href: '/#faq' },
                { name: 'Contact', href: '/contact' }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-muted-foreground hover:text-primary transition-colors text-base">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wider text-foreground uppercase mb-6">Programs</h3>
            <ul className="flex flex-col space-y-4">
              {[
                'Experiential Workshops',
                'Teacher Training',
                'Term-Long Collaborations',
                'Holiday Camps'
              ].map((item) => (
                <li key={item}>
                  <Link href="/programs" className="text-muted-foreground hover:text-primary transition-colors text-base">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wider text-foreground uppercase mb-6">Contact Us</h3>
            <ul className="flex flex-col space-y-4 mb-8">
              <li>
                <a href="mailto:info@mokominds.com" className="flex items-center text-muted-foreground hover:text-primary transition-colors group">
                  <Mail className="w-4 h-4 mr-3 shrink-0 group-hover:text-primary" />
                  <span className="text-base">info@mokominds.com</span>
                </a>
              </li>
              <li>
                <a href="tel:+918660614415" className="flex items-center text-muted-foreground hover:text-primary transition-colors group">
                  <Phone className="w-4 h-4 mr-3 shrink-0 group-hover:text-primary" />
                  <span className="text-base">+91 866 061 4415</span>
                </a>
              </li>
              <li className="flex items-start text-muted-foreground">
                <MapPin className="w-4 h-4 mr-3 mt-1 shrink-0" />
                <span className="text-base leading-relaxed">
                  Bengaluru, India
                </span>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex items-center space-x-5">
              <a
                href="https://in.linkedin.com/in/monia-jain-398042195"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="relative text-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
              >
                <span className="absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-x-1/2 -translate-y-1/2 pointer-fine:hidden" aria-hidden="true" />
                <FaLinkedin className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/mokominds_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="relative text-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
              >
                <span className="absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-x-1/2 -translate-y-1/2 pointer-fine:hidden" aria-hidden="true" />
                <FaInstagram className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Divider & Legal */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            &copy; {new Date().getFullYear()} Moko Minds. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
