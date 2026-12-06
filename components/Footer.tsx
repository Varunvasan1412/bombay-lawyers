import React from "react";
import Link from "next/link";
import Image from "next/image";
import { practiceAreas, siteConfig } from "@/lib/data";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const workingHours = [
    { day: "Monday", hours: "9AM - 5PM" },
    { day: "Tuesday", hours: "9AM - 5PM" },
    { day: "Wednesday", hours: "9AM - 5PM" },
    { day: "Thursday", hours: "9AM - 5PM" },
    { day: "Friday", hours: "9AM - 5PM" },
    { day: "Saturday", hours: "Appointment Only" },
    { day: "Sunday", hours: "Closed" },
  ];

  return (
    <footer className="bg-[#111111] text-white border-t border-white/15 pt-16 sm:pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/15">
          {/* Brand Column (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-block mb-4">
                <div className="relative h-20 sm:h-24 w-72 sm:w-96">
                  <Image
                    src="/images/footer-logo-alt.webp"
                    alt="Bombay Lawyers"
                    fill
                    sizes="(max-width: 640px) 288px, 384px"
                    className="object-contain object-left drop-shadow-[0_2px_10px_rgba(201,154,61,0.25)]"
                  />
                </div>
              </Link>

              <p
                className="text-sm sm:text-base text-neutral-200 leading-relaxed max-w-sm mb-6 font-medium"
                style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
              >
                Providing strategic, trusted and tailored legal counsel for individuals, families and corporations across Australia.
              </p>

              {/* Google Review Badge */}
              <div className="mb-6">
                <div className="relative h-11 w-48">
                  <Image
                    src="/images/google-review.webp"
                    alt="Bombay Lawyers 5-Star Google Reviews"
                    fill
                    sizes="200px"
                    className="object-contain object-left"
                  />
                </div>
              </div>
            </div>

            {/* Direct Contact Info & Social Icons */}
            <div className="space-y-3 text-xs sm:text-sm text-neutral-200 font-sans">
              <a
                href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`}
                className="flex items-center gap-2.5 text-white hover:text-[#E6B955] transition-colors font-medium"
              >
                <Phone className="w-4 h-4 text-[#E6B955]" />
                <span>{siteConfig.phone}</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2.5 text-white hover:text-[#E6B955] transition-colors font-medium"
              >
                <Mail className="w-4 h-4 text-[#E6B955]" />
                <span>{siteConfig.email}</span>
              </a>
              <div className="flex items-center gap-2.5 text-neutral-300">
                <MapPin className="w-4 h-4 text-[#E6B955] flex-shrink-0" />
                <span>{siteConfig.address}</span>
              </div>

              {/* Social Media Icons */}
              <div className="pt-3 flex items-center gap-3">
                <span
                  className="text-xs uppercase tracking-[0.18em] text-[#E6B955] font-bold block font-cinzel"
                  style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
                >
                  FOLLOW US:
                </span>
                {[
                  {
                    name: "Facebook",
                    href: siteConfig.facebook,
                    iconSvg: (
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                      </svg>
                    ),
                  },
                  {
                    name: "LinkedIn",
                    href: siteConfig.linkedin,
                    iconSvg: (
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                      </svg>
                    ),
                  },
                ].map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Bombay Lawyers on ${soc.name}`}
                    className="w-7 h-7 rounded-full border border-white/30 text-[#E6B955] hover:text-[#111111] hover:bg-[#E6B955] hover:border-[#E6B955] flex items-center justify-center transition-all duration-200"
                  >
                    {soc.iconSvg}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* EXPLORE OUR WORK Column (4 Cols) */}
          <div className="lg:col-span-4 pt-2">
            <h3
              className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#E6B955] font-bold mb-3 font-cinzel"
              style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
            >
              PRACTICE AREAS
            </h3>
            <div className="w-12 h-[2px] bg-[#C99A3D] mb-6" />

            <ul className="space-y-4 text-xs sm:text-sm font-sans text-neutral-200">
              {[
                { title: "Immigration Law", slug: "immigration-law" },
                { title: "Family Law", slug: "family-law" },
                { title: "Criminal Law", slug: "criminal-law" },
                { title: "Litigation & Dispute Resolution", slug: "litigation-dispute-resolution" },
                { title: "Insolvency & Liquidation", slug: "insolvency-liquidation" },
              ].map((pa) => (
                <li key={pa.slug}>
                  <Link
                    href={`/practice-areas/${pa.slug}`}
                    className="hover:text-[#E6B955] transition-colors flex items-center gap-2.5 group font-medium text-neutral-100"
                  >
                    <span className="w-1.5 h-1.5 bg-[#C99A3D] rounded-xs flex-shrink-0 group-hover:scale-125 transition-transform" />
                    <span className="group-hover:translate-x-1 transition-transform">
                      {pa.title}
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/practice-areas"
                  className="hover:text-[#E6B955] transition-colors flex items-center gap-2.5 group font-semibold text-[#E6B955]"
                >
                  <span className="group-hover:translate-x-1 transition-transform">
                    View all practice areas &rarr;
                  </span>
                </Link>
              </li>
            </ul>

            <h3
              className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#E6B955] font-bold mt-10 mb-3 font-cinzel"
              style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
            >
              AREAS WE SERVE
            </h3>
            <div className="w-12 h-[2px] bg-[#C99A3D] mb-4" />
            <p className="text-xs sm:text-sm font-sans text-neutral-200 leading-relaxed max-w-sm">
              Cranbourne, Clyde North, Berwick, Narre Warren, Hampton Park, Dandenong, Pakenham and Officer, with online and phone consultations for clients Australia-wide.
            </p>
          </div>

          {/* WORKING HOURS Column (4 Cols) */}
          <div className="lg:col-span-4 pt-2">
            <h3
              className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#E6B955] font-bold mb-3 font-cinzel"
              style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
            >
              WORKING HOURS
            </h3>
            <div className="w-12 h-[2px] bg-[#C99A3D] mb-6" />

            <div className="space-y-3.5 text-xs sm:text-sm font-sans text-neutral-200 max-w-xs">
              {workingHours.map((wh) => (
                <div
                  key={wh.day}
                  className="flex items-center justify-between border-b border-white/10 pb-2.5"
                >
                  <span className="text-white font-medium">{wh.day}</span>
                  <span
                    className={`font-bold ${wh.hours === "Closed" ? "text-neutral-400" : "text-[#E6B955]"
                      }`}
                  >
                    {wh.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal / Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-center sm:justify-between text-center sm:text-left text-xs sm:text-sm text-neutral-200 font-sans gap-4">
          <p className="font-medium text-neutral-200">
            &copy; {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-2 text-xs font-medium text-center sm:text-right">
            <Link href="/privacy" className="text-neutral-200 hover:text-[#E6B955] transition-colors">
              Privacy Policy
            </Link>
            <span className="text-neutral-600">&bull;</span>
            <Link href="/terms" className="text-neutral-200 hover:text-[#E6B955] transition-colors">
              Terms &amp; Conditions
            </Link>
            <span className="text-neutral-600">&bull;</span>
            <Link href="/faq" className="text-neutral-200 hover:text-[#E6B955] transition-colors">
              FAQ
            </Link>
            <span className="text-neutral-600">&bull;</span>
            <a
              href="https://www.meriity.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E6B955] hover:underline font-semibold transition-colors"
            >
              Crafted by Meriity
            </a>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 text-xs text-neutral-300 leading-relaxed w-full text-center sm:text-left border-t border-white/10 pt-4 font-medium">
          Disclaimer: The information provided on this website is for general information purpose only and should not be construed as legal advice. Consult with our friendly lawyers regarding your individual situation.
        </div>
      </div>
    </footer>
  );
}
