"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PracticeAreas() {
  const services = [
    {
      numDisplay: "01",
      title: "IMMIGRATION LAW",
      slug: "immigration-law",
      description:
        "Guiding you through visa, appeal and other migration matters with clarity and care.",
      iconSvg: (
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
        </svg>
      ),
    },
    {
      numDisplay: "02",
      title: "FAMILY LAW",
      slug: "family-law",
      description:
        "Compassionate assistance for separation, parenting, property and other family law matters.",
      iconSvg: (
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ),
    },
    {
      numDisplay: "03",
      title: "CRIMINAL LAW",
      slug: "criminal-law",
      description:
        "Strong, Discreet and strategic defence representation at every stage of the process.",
      iconSvg: (
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 6h2v2h-2V7zm0 4h2v6h-2v-6z" />
        </svg>
      ),
    },
    {
      numDisplay: "04",
      title: "LITIGATION & DISPUTE RESOLUTION",
      slug: "litigation-dispute-resolution",
      description:
        "Effective representation in court and other assistance in other dispute resolution processes.",
      iconSvg: (
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm6 12H6v-1c0-2 4-3.1 6-3.1s6 1.1 6 3.1v1z" />
        </svg>
      ),
    },
    {
      numDisplay: "05",
      title: "INSOLVENCY & LIQUIDATION",
      slug: "insolvency-liquidation",
      description:
        "Practical legal advice and solutions related to insolvency and liquidation letters.",
      iconSvg: (
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
          <path d="M11.5 1L2 6v2h19V6l-9.5-5zM4 10v7h3v-7H4zm6 0v7h3v-7h-3zm6 0v7h3v-7h-3zM2 19v3h19v-3H2z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#F8F6F3] border-b border-[#EAE3D4] relative overflow-hidden">
      {/* Background Decorative Radial Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(201,154,61,0.07)_0%,transparent_65%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14 lg:mb-20 max-w-3xl mx-auto">
          <span
            className="font-cinzel text-[#C99A3D] text-xs sm:text-sm uppercase tracking-[0.24em] font-bold block mb-3"
            style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
          >
            OUR PRACTICE AREAS
          </span>
          <h2
            className="font-serif text-[#1E0A4D] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] mb-4"
            style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
          >
            How We Can Help
          </h2>
          <div className="w-16 h-[2px] bg-[#C99A3D] mx-auto mb-5" />
          <p
            className="text-[#555048] text-sm sm:text-base font-sans font-medium leading-relaxed max-w-xl mx-auto"
            style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
          >
            Providing dedicated, strategic counsel to individuals, families, and businesses across Australia with boutique excellence.
          </p>
        </div>

        {/* 5-Card Grid Layout with Centered Second Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 sm:gap-10">
          {services.map((srv, idx) => {
            const isFourth = idx === 3;
            const isFifth = idx === 4;

            return (
              <Link
                key={srv.numDisplay}
                href={`/practice-areas/${srv.slug}`}
                className={`group relative flex flex-col justify-between p-8 rounded-2xl bg-[#160833] border border-[#C99A3D]/40 hover:border-[#E6B955] shadow-lg hover:shadow-[0_20px_40px_rgba(201,154,61,0.25)] hover:-translate-y-1.5 transition-all duration-500 overflow-hidden ${
                  isFourth
                    ? "lg:col-span-2 lg:col-start-2"
                    : isFifth
                    ? "md:col-span-2 lg:col-span-2 md:max-w-md md:mx-auto lg:max-w-none w-full"
                    : "lg:col-span-2"
                }`}
              >
                {/* Top Gold Accent Bar */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C99A3D] group-hover:bg-[#E6B955] transition-colors" />

                <div className="relative z-10">
                  {/* Top Header: Icon & Number */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-xl bg-[#1E0A4D]/80 border border-[#C99A3D]/40 text-[#E6B955] flex items-center justify-center group-hover:bg-[#C99A3D] group-hover:border-[#E6B955] group-hover:text-[#160833] transition-all duration-300 shadow-md">
                      {srv.iconSvg}
                    </div>
                    <span
                      className="font-serif text-[#E6B955] text-xs font-bold tracking-widest"
                      style={{ fontFamily: 'var(--font-cinzel), serif' }}
                    >
                      {srv.numDisplay}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className="text-white text-xl font-bold uppercase tracking-wide mb-3 group-hover:text-[#E6B955] transition-colors leading-snug"
                    style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
                  >
                    {srv.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-neutral-200 text-sm leading-relaxed font-medium"
                    style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
                  >
                    {srv.description}
                  </p>
                </div>

                {/* Bottom CTA Link */}
                <div className="relative z-10 pt-6 mt-6 border-t border-[#C99A3D]/30 flex items-center justify-between text-xs font-cinzel font-bold text-[#E6B955] group-hover:text-white transition-colors uppercase tracking-[0.18em]" style={{ fontFamily: 'var(--font-cinzel), serif' }}>
                  <span>Explore Practice</span>
                  <ArrowRight className="w-4 h-4 text-[#C99A3D] group-hover:text-white group-hover:translate-x-1.5 transition-all duration-300" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
