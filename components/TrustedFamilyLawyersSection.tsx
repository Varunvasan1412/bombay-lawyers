import React from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";

interface TrustedFamilyLawyersSectionProps {
  className?: string;
}

export default function TrustedFamilyLawyersSection({
  className = "",
}: TrustedFamilyLawyersSectionProps) {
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
          eyebrow="OUR FAMILY LAW PRACTICE"
          title="Trusted Family"
          italicWord="Lawyers in Melbourne"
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
            Family law matters often involve some of life&apos;s most significant personal and financial decisions. Separation, divorce and parenting disputes can create uncertainty, stress and emotional challenges for everyone involved.
          </p>
          <p>
            At Bombay Lawyers, we provide clear, practical legal advice to help clients navigate family law matters with confidence and clarity. We understand that resolving family disputes requires more than legal knowledge—it requires sensitivity, strategic thinking and a focus on achieving outcomes that support long-term stability.
          </p>
          <p className="text-[#E6B955] font-serif italic text-base sm:text-xl font-semibold leading-relaxed pt-4 border-t border-[#C99A3D]/30 max-w-3xl mx-auto">
            Our family law team assists individuals, couples, parents and grandparents across a broad range of family law matters. Whether your matter can be resolved through negotiation, mediation or requires court intervention, we are committed to protecting your interests while working towards practical and cost-effective solutions.
          </p>
        </div>
      </div>
    </section>
  );
}
