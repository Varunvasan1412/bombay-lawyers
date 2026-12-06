"use client";

import React from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";

interface TrustedLitigationLawyersSectionProps {
  className?: string;
}

export default function TrustedLitigationLawyersSection({
  className = "",
}: TrustedLitigationLawyersSectionProps) {
  return (
    <section
      className={`py-16 lg:py-24 bg-[#1E0A4D] text-white relative overflow-hidden border-b border-[#C99A3D]/25 ${className}`}
    >
      {/* Background Texture & Ambient Dark Luxury Lighting */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-20 mix-blend-luminosity">
        <Image
          src="/images/commitment-pattern.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E0A4D] via-[#160833]/95 to-[#1E0A4D] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,154,61,0.18)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10 text-center">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="OUR LITIGATION & DISPUTE PRACTICE"
          title="Trusted Litigation &"
          italicWord="Dispute Resolution Lawyers"
          align="center"
          theme="dark"
          className="mb-8"
        />

        {/* Centered Narrative Paragraphs */}
        <div
          className="space-y-5 text-sm sm:text-base md:text-lg text-neutral-200 font-sans font-medium leading-relaxed text-center"
          style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 500 }}
        >
          <p>
            Legal disputes can place significant pressure on individuals and businesses alike. Unresolved conflicts can impact finances, business operations, professional relationships and future opportunities.
          </p>
          <p>
            At Bombay Lawyers, we assist clients in navigating disputes with clarity, confidence and a strong focus on achieving practical outcomes. While litigation is sometimes necessary, we recognise that court proceedings are not always the most effective solution. Our lawyers explore all available avenues for resolution, including negotiation, mediation and alternative dispute resolution processes, before recommending litigation where appropriate.
          </p>
          <p>
            When court action becomes necessary, we provide strategic representation and strong advocacy throughout every stage of the proceedings.
          </p>
          <p className="text-[#E6B955] font-serif italic text-base sm:text-xl font-semibold leading-relaxed pt-5 border-t border-[#C99A3D]/30 max-w-3xl mx-auto">
            Whether you are seeking to enforce your rights, defend a claim or resolve a business dispute, our team is committed to helping you achieve the best possible outcome.
          </p>
        </div>
      </div>
    </section>
  );
}
