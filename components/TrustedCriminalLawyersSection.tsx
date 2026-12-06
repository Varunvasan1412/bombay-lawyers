import React from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";

interface TrustedCriminalLawyersSectionProps {
  className?: string;
}

export default function TrustedCriminalLawyersSection({
  className = "",
}: TrustedCriminalLawyersSectionProps) {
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
          eyebrow="OUR CRIMINAL DEFENCE PRACTICE"
          title="Trusted Criminal"
          italicWord="Defence Lawyers"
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
            Criminal charges can have serious consequences, including fines, licence suspensions, intervention orders, criminal records and, in some cases, imprisonment. The earlier legal advice is obtained, the greater the opportunity to protect your rights and prepare an effective defence.
          </p>
          <p>
            At Bombay Lawyers, we understand that every criminal matter is different. We provide clear legal advice, strong advocacy and practical solutions tailored to each client&apos;s circumstances.
          </p>
          <p>
            We regularly represent individuals in criminal proceedings, traffic offences, intervention order matters and appeals. Whether your matter is resolved through negotiations, diversion programs or contested court hearings, our focus remains on achieving the most favourable outcome possible.
          </p>
          <p className="text-[#E6B955] font-serif italic text-base sm:text-xl font-semibold leading-relaxed pt-5 border-t border-[#C99A3D]/30 max-w-3xl mx-auto">
            If you have been contacted by police, invited to attend an interview, charged with an offence or served with an Intervention Order, we encourage you to seek legal advice immediately.
          </p>
        </div>
      </div>
    </section>
  );
}
