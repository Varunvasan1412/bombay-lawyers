import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/data";

export default function TopBar() {
  const socialLinks = [
    {
      name: "Facebook",
      href: siteConfig.facebook,
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: siteConfig.linkedin,
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="bg-[#F8F6F3] text-[#222222] border-b border-[#EAE3D4] text-[11px] font-sans py-2.5 transition-all">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Left Info: Contact details & Chambers */}
        <div className="flex items-center flex-wrap gap-4 sm:gap-6">
          <a
            href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`}
            className="flex items-center gap-1.5 text-[#1E0A4D] hover:text-[#C99A3D] transition-colors"
          >
            <Phone className="w-3 h-3 text-[#C99A3D]" />
            <span className="font-semibold tracking-wider">{siteConfig.phone}</span>
          </a>

          <span className="hidden sm:inline text-[#C99A3D]/40">&bull;</span>

          <a
            href={`mailto:${siteConfig.email}`}
            className="hidden sm:flex items-center gap-1.5 text-[#1E0A4D] hover:text-[#C99A3D] transition-colors"
          >
            <Mail className="w-3 h-3 text-[#C99A3D]" />
            <span className="font-semibold">{siteConfig.email}</span>
          </a>

          <span className="hidden md:inline text-[#C99A3D]/40">&bull;</span>

          <div className="hidden md:flex items-center gap-1.5 text-[#1E0A4D]">
            <MapPin className="w-3 h-3 text-[#C99A3D]" />
            <span className="font-semibold">Cranbourne, Melbourne &middot; Serving clients Australia-wide</span>
          </div>
        </div>

        {/* Right Info: Social Icons Group Only */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-[10px] uppercase tracking-[0.16em] text-[#C99A3D] font-semibold mr-1">
            Follow Us:
          </span>

          {socialLinks.map((soc) => (
            <a
              key={soc.name}
              href={soc.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Bombay Lawyers on ${soc.name}`}
              className="w-7 h-7 rounded-full border border-[#1E0A4D]/20 text-[#1E0A4D] hover:text-[#F8F6F3] hover:bg-[#1E0A4D] hover:border-[#1E0A4D] flex items-center justify-center transition-all duration-200"
            >
              {soc.icon}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
