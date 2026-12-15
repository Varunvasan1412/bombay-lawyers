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
    {
      name: "Instagram",
      href: siteConfig.instagram,
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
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
          <span className="hidden sm:inline text-[10px] uppercase tracking-[0.16em] text-[#8B6A24] font-semibold mr-1">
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
