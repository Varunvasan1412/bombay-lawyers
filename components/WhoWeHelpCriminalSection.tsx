"use client";

import React, { useState } from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { 
  ShieldAlert, 
  Car, 
  ShieldCheck, 
  Gavel, 
  Scale
} from "lucide-react";

export default function WhoWeHelpCriminalSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const groups = [
    {
      numDisplay: "01",
      title: "Individuals Facing Criminal Charges",
      description: "Providing defence representation and legal guidance.",
      iconSvg: <ShieldAlert className="w-8 h-8 text-[#C99A3D]" />,
    },
    {
      numDisplay: "02",
      title: "Drivers Facing Traffic Offences",
      description: "Protecting licences, livelihoods and legal rights.",
      iconSvg: <Car className="w-8 h-8 text-[#C99A3D]" />,
    },
    {
      numDisplay: "03",
      title: "Applicants Seeking Protection Orders",
      description: "Assisting individuals seeking intervention order protection.",
      iconSvg: <ShieldCheck className="w-8 h-8 text-[#C99A3D]" />,
    },
    {
      numDisplay: "04",
      title: "Respondents to Intervention Orders",
      description: "Providing strategic advice and Court representation.",
      iconSvg: <Gavel className="w-8 h-8 text-[#C99A3D]" />,
    },
    {
      numDisplay: "05",
      title: "Individuals Seeking Appeals",
      description: "Reviewing decisions and identifying potential grounds of appeal.",
      iconSvg: <Scale className="w-8 h-8 text-[#C99A3D]" />,
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#F8F6F3] border-b border-[#EAE3D4] relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,154,61,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <SectionHeading
          eyebrow="CLIENT GROUPS WE DEFEND"
          title="Who We"
          italicWord="Help"
          align="center"
          subtitle="Dedicated legal counsel structured for individuals, drivers, applicants, respondents, and appellants across Melbourne & Victoria."
          className="mb-12 lg:mb-16"
        />

        {/* Desktop View (1024px+): Radial Orbital Layout */}
        <div className="hidden lg:block relative w-full max-w-5xl mx-auto min-h-[720px]">
          {/* SVG Connecting Spoke Lines & Dashed Orbital Circle */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-50"
            viewBox="0 0 800 720"
          >
            <circle
              cx="400"
              cy="360"
              r="250"
              fill="none"
              stroke="#C99A3D"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            {[
              { x: 400, y: 70 },   // Node 0: Top Center
              { x: 650, y: 210 },  // Node 1: Top Right
              { x: 580, y: 590 },  // Node 2: Bottom Right
              { x: 220, y: 590 },  // Node 3: Bottom Left
              { x: 150, y: 210 },  // Node 4: Top Left
            ].map((pt, idx) => (
              <line
                key={idx}
                x1="400"
                y1="360"
                x2={pt.x}
                y2={pt.y}
                stroke={hoveredIdx === idx ? "#C99A3D" : "#B39A6B"}
                strokeWidth={hoveredIdx === idx ? "2.5" : "1"}
                strokeOpacity={hoveredIdx === idx ? "0.9" : "0.35"}
                className="transition-all duration-300"
              />
            ))}
          </svg>

          {/* Central Logo Orb Hub */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center pointer-events-none">
            <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-full bg-[#F8F6F3] border-2 border-[#C99A3D] p-5 flex items-center justify-center shadow-[0_4px_40px_rgba(201,154,61,0.28)] pointer-events-auto">
              <div className="absolute -inset-3 rounded-full border border-[#C99A3D]/40 animate-[spin_25s_linear_infinite] pointer-events-none" />
              <div className="relative w-44 h-44 sm:w-52 sm:h-52">
                <Image
                  src="/images/Footer Logo png.webp"
                  alt="Bombay Lawyers Logo"
                  fill
                  sizes="(max-width: 768px) 192px, 224px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* 5 Orbiting Audience Cards */}
          {[
            { posClass: "top-0 left-1/2 -translate-x-1/2", idx: 0 },
            { posClass: "top-[14%] right-0 lg:right-[1%]", idx: 1 },
            { posClass: "bottom-[2%] right-[1%] lg:right-[5%]", idx: 2 },
            { posClass: "bottom-[2%] left-[1%] lg:left-[5%]", idx: 3 },
            { posClass: "top-[14%] left-0 lg:left-[1%]", idx: 4 },
          ].map(({ posClass, idx }) => {
            const group = groups[idx];
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={group.numDisplay}
                className={`absolute ${posClass} w-64 lg:w-72 z-20 transition-all duration-300`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <div
                  className={`block p-5 sm:p-6 rounded-xl bg-white/95 backdrop-blur-md border text-center transition-all duration-300 shadow-md ${
                    isHovered
                      ? "border-[#C99A3D] shadow-[0_10px_30px_rgba(201,154,61,0.22)] -translate-y-1 bg-white"
                      : "border-[#EAE3D4] hover:border-[#C99A3D]"
                  }`}
                >
                  {/* Icon */}
                  <div className="mb-3 flex justify-center">
                    {group.iconSvg}
                  </div>

                  {/* Title */}
                  <h3
                    className="text-[#1E0A4D] text-base font-bold uppercase tracking-wider mb-2 leading-snug"
                    style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
                  >
                    {group.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-[#555048] text-xs leading-relaxed font-medium"
                    style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
                  >
                    {group.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet Responsive View (< 1024px) */}
        <div className="lg:hidden flex flex-col items-center">
          {/* Mobile/Tablet Central Logo Orb Header */}
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-[#F8F6F3] border-2 border-[#C99A3D] p-4 flex items-center justify-center shadow-lg mb-10">
            <div className="absolute -inset-2.5 rounded-full border border-[#C99A3D]/40 animate-[spin_25s_linear_infinite] pointer-events-none" />
            <div className="relative w-40 h-40 sm:w-48 sm:h-48">
              <Image
                src="/images/Footer Logo png.webp"
                alt="Bombay Lawyers Logo"
                fill
                sizes="(max-width: 768px) 160px, 192px"
                className="object-contain"
              />
            </div>
          </div>

          {/* Responsive Cards Grid for Tablet & Mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mx-auto">
            {groups.map((group, idx) => {
              const isLastAndOdd = idx === groups.length - 1 && groups.length % 2 !== 0;

              return (
                <div
                  key={group.numDisplay}
                  className={`p-6 rounded-xl bg-white border border-[#EAE3D4] hover:border-[#C99A3D] text-center flex flex-col items-center transition-all shadow-sm hover:shadow-md ${
                    isLastAndOdd ? "md:col-span-2 md:max-w-md md:mx-auto w-full" : ""
                  }`}
                >
                  <div className="mb-3 flex justify-center">
                    {group.iconSvg}
                  </div>

                  <h3
                    className="text-[#1E0A4D] text-lg font-bold uppercase tracking-wider mb-2 leading-snug"
                    style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
                  >
                    {group.title}
                  </h3>

                  <p
                    className="text-[#555048] text-xs sm:text-sm leading-relaxed font-medium"
                    style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
                  >
                    {group.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
