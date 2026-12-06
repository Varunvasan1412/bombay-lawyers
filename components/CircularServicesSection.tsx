"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Shield, FileText, Building2, Scale, Compass } from "lucide-react";

export default function CircularServicesSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items = [
    {
      number: "01",
      title: "IMMIGRATION LAW",
      slug: "immigration-law",
      icon: Shield,
      description:
        "Guiding you through visa applications, tribunal appeals, employer sponsorships, and complex migration matters.",
    },
    {
      number: "02",
      title: "FAMILY LAW",
      slug: "family-law",
      icon: FileText,
      description:
        "Compassionate, strategic assistance for divorce, parenting arrangements, property settlements, and family disputes.",
    },
    {
      number: "03",
      title: "CRIMINAL LAW",
      slug: "criminal-law",
      icon: Building2,
      description:
        "Strong, discreet, and dedicated defence representation at every stage of police investigations and court proceedings.",
    },
    {
      number: "04",
      title: "LITIGATION & DISPUTES",
      slug: "litigation-dispute-resolution",
      icon: Scale,
      description:
        "Effective court representation, commercial litigation, arbitration, and negotiation to protect your rights and assets.",
    },
    {
      number: "05",
      title: "INSOLVENCY & RESTRUCTURING",
      slug: "insolvency-liquidation",
      icon: Compass,
      description:
        "Strategic guidance for businesses and individuals facing financial challenges, director safe harbour, and restructuring.",
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#1E0A4D] text-[#F8F6F3] relative overflow-hidden border-b border-[#C99A3D]/20">
      {/* Background Subtle Gradient & Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,154,61,0.12)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16 lg:mb-20 max-w-3xl mx-auto">
          <span
            className="font-cinzel text-[#E6B955] text-xs sm:text-sm uppercase tracking-[0.24em] font-bold block mb-3"
            style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
          >
            INTEGRATED PRACTICE DISCIPLINES
          </span>
          <h2
            className="font-serif text-white text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] mb-4"
            style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
          >
            360° Legal Capabilities
          </h2>
          <div className="w-16 h-[2px] bg-[#C99A3D] mx-auto mb-5" />
          <p
            className="text-neutral-300 text-sm sm:text-base font-sans font-medium leading-relaxed max-w-xl mx-auto"
            style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
          >
            Surrounding your legal needs with dedicated specialized practice areas, aligned around one unified commitment to boutique excellence.
          </p>
        </div>

        {/* Circular Hub Diagram (Desktop) & Grid Layout (Mobile) */}
        <div className="relative">
          {/* Desktop Orbit Diagram View */}
          <div className="hidden lg:block relative w-full max-w-5xl mx-auto min-h-[620px]">
            {/* SVG Connecting Dashed Orbital Circle */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-40"
              viewBox="0 0 800 620"
            >
              <circle
                cx="400"
                cy="310"
                r="210"
                fill="none"
                stroke="#C99A3D"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
              {/* Radial Spokes from Center (400, 310) */}
              {[
                { x: 400, y: 85 },   // Node 0: Top
                { x: 600, y: 190 },  // Node 1: Top Right
                { x: 525, y: 510 },  // Node 2: Bottom Right
                { x: 275, y: 510 },  // Node 3: Bottom Left
                { x: 200, y: 190 },  // Node 4: Top Left
              ].map((pt, idx) => (
                <line
                  key={idx}
                  x1="400"
                  y1="310"
                  x2={pt.x}
                  y2={pt.y}
                  stroke={activeIndex === idx ? "#E6B955" : "#C99A3D"}
                  strokeWidth={activeIndex === idx ? "2.5" : "1"}
                  strokeOpacity={activeIndex === idx ? "0.95" : "0.35"}
                  className="transition-all duration-300"
                />
              ))}
            </svg>

            {/* Middle Logo Orb Hub */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center">
              <div className="relative w-36 h-36 rounded-full bg-[#160833] border-2 border-[#C99A3D] p-3 flex flex-col items-center justify-center shadow-[0_0_35px_rgba(201,154,61,0.2)] group">
                <div className="absolute -inset-2 rounded-full border border-[#C99A3D]/30 animate-[spin_25s_linear_infinite] pointer-events-none" />
                <div className="relative w-24 h-12 mb-0.5">
                  <Image
                    src="/images/footer-logo-alt.webp"
                    alt="Bombay Lawyers"
                    fill
                    className="object-contain"
                  />
                </div>
                <span
                  className="text-[#E6B955] text-[9px] tracking-[0.18em] font-cinzel font-semibold uppercase"
                  style={{ fontFamily: '"Cinzel", serif' }}
                >
                  BOUTIQUE LAW
                </span>
              </div>
            </div>

            {/* 5 Orbiting Content Cards */}
            {[
              { posClass: "top-0 left-1/2 -translate-x-1/2", idx: 0 },
              { posClass: "top-[13%] right-[1%] lg:right-[3%]", idx: 1 },
              { posClass: "bottom-[2%] right-[2%] lg:right-[6%]", idx: 2 },
              { posClass: "bottom-[2%] left-[2%] lg:left-[6%]", idx: 3 },
              { posClass: "top-[13%] left-[1%] lg:left-[3%]", idx: 4 },
            ].map(({ posClass, idx }) => {
              const item = items[idx];
              const IconComp = item.icon;
              const isHovered = activeIndex === idx;

              return (
                <div
                  key={item.number}
                  className={`absolute ${posClass} w-72 z-20 transition-all duration-300`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  <Link
                    href={item.slug === "contact" ? "/contact" : `/practice-areas/${item.slug}`}
                    className={`block p-6 rounded-xl bg-[#260D59]/90 backdrop-blur-md border transition-all duration-300 ${
                      isHovered
                        ? "border-[#E6B955] shadow-[0_0_30px_rgba(230,185,85,0.3)] -translate-y-1 bg-[#2E106B]"
                        : "border-[#C99A3D]/30 hover:border-[#C99A3D]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="text-[#E6B955] font-cinzel text-xs font-semibold tracking-wider"
                        style={{ fontFamily: '"Cinzel", serif' }}
                      >
                        {item.number}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-[#C99A3D]/15 text-[#E6B955] flex items-center justify-center">
                        <IconComp className="w-4 h-4" />
                      </div>
                    </div>

                    <h3
                      className="text-white text-base font-bold uppercase tracking-wider mb-2 transition-colors"
                      style={{ fontFamily: '"Cormorant Garamond", serif' }}
                    >
                      {item.title}
                    </h3>

                    <p
                      className="text-white/80 text-xs leading-relaxed"
                      style={{ fontFamily: '"Montserrat", sans-serif' }}
                    >
                      {item.description}
                    </p>
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Mobile & Tablet Responsive Cards List View */}
          <div className="lg:hidden flex flex-col items-center">
            {/* Mobile Central Logo Badge */}
            <div className="relative w-36 h-36 rounded-full bg-[#160833] border-2 border-[#C99A3D] p-3 flex flex-col items-center justify-center shadow-xl mb-10">
              <div className="relative w-28 h-12 mb-1">
                <Image
                  src="/images/footer-logo-alt.webp"
                  alt="Bombay Lawyers"
                  fill
                  className="object-contain"
                />
              </div>
              <span
                className="text-[#E6B955] text-[9px] tracking-[0.2em] font-cinzel font-semibold uppercase"
                style={{ fontFamily: '"Cinzel", serif' }}
              >
                BOUTIQUE LAW
              </span>
            </div>

            {/* Mobile Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
              {items.map((item) => {
                const IconComp = item.icon;
                return (
                  <Link
                    key={item.number}
                    href={item.slug === "contact" ? "/contact" : `/practice-areas/${item.slug}`}
                    className="p-6 rounded-xl bg-[#260D59] border border-[#C99A3D]/40 hover:border-[#E6B955] transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className="text-[#E6B955] font-cinzel text-xs font-semibold tracking-wider"
                          style={{ fontFamily: '"Cinzel", serif' }}
                        >
                          {item.number}
                        </span>
                        <div className="w-8 h-8 rounded-full bg-[#C99A3D]/20 text-[#E6B955] flex items-center justify-center">
                          <IconComp className="w-4 h-4" />
                        </div>
                      </div>

                      <h3
                        className="text-white text-base font-bold uppercase tracking-wider mb-2"
                        style={{ fontFamily: '"Cormorant Garamond", serif' }}
                      >
                        {item.title}
                      </h3>

                      <p
                        className="text-white/80 text-xs leading-relaxed"
                        style={{ fontFamily: '"Montserrat", sans-serif' }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
