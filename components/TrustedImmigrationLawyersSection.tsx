import React from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";

interface TrustedImmigrationLawyersSectionProps {
  className?: string;
}

export default function TrustedImmigrationLawyersSection({
  className = "",
}: TrustedImmigrationLawyersSectionProps) {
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
          eyebrow="OUR MIGRATION PRACTICE"
          title="Trusted Immigration"
          italicWord="Lawyers in Australia"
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
            Australia&apos;s immigration laws are complex, highly regulated and constantly evolving. Visa requirements, eligibility criteria and government policies can change frequently, making professional legal advice essential when making important migration decisions.
          </p>
          <p>
            At Bombay Lawyers, we provide comprehensive immigration law services to individuals, families, skilled professionals, employers and businesses across Australia and internationally. Our team assists clients through every stage of the immigration process, from visa applications and sponsorship arrangements to appeals, permanent residency and citizenship matters.
          </p>
          <p>
            We understand that immigration decisions often impact careers, businesses, family relationships and long-term opportunities. That&apos;s why we take a strategic and personalised approach, ensuring every client receives practical advice and tailored legal solutions aligned with their goals.
          </p>
          <p className="text-[#E6B955] font-serif italic text-base sm:text-xl font-semibold leading-relaxed pt-6 border-t border-[#C99A3D]/30 max-w-3xl mx-auto">
            Whether you&apos;re planning to study, work, invest, reunite with family members or establish a future in Australia, our team is committed to helping you navigate the process with confidence.
          </p>
        </div>
      </div>
    </section>
  );
}
