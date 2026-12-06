import React from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { ShieldCheck, HeartHandshake } from "lucide-react";

interface OurCommitmentSectionProps {
  className?: string;
}

export default function OurCommitmentSection({ className = "" }: OurCommitmentSectionProps) {
  return (
    <section className={`py-12 sm:py-16 lg:py-24 bg-[#F5F1E8] border-b border-[#1A1A1A]/10 relative overflow-hidden ${className}`}>
      {/* Background Pattern Image & Ambient Luxury Overlay */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-15 mix-blend-multiply">
        <Image
          src="/images/commitment-pattern.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#FAF8F4]/80 via-[#F5F1E8]/90 to-[#EAE3D4]/80 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,154,61,0.15)_0%,transparent_65%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Left Column: Content (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Section Heading */}
            <SectionHeading
              eyebrow="OUR COMMITMENT"
              title="Supporting You Through Every Stage of"
              italicWord="Professional Life and Business"
              className="mb-6 sm:mb-8"
            />

            {/* Content Text - Exact Content Provided */}
            <div
              className="space-y-4 sm:space-y-5 text-sm sm:text-base md:text-lg text-[#555048] font-sans font-medium leading-relaxed mb-6 sm:mb-8"
              style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
            >
              <p className="text-[#1E0A4D] font-serif italic text-lg sm:text-xl font-semibold leading-relaxed">
                Life presents opportunities, challenges and important decisions.
              </p>
              <p>
                Whether you are building a future in Australia, protecting your family, expanding a business, planning your estate, managing a workplace issue or resolving a dispute, Bombay Lawyers is committed to providing trusted legal guidance and practical solutions.
              </p>
              <p>
                We understand that behind every legal matter is a person, a family or a business seeking clarity, certainty and confidence.
              </p>
            </div>

            {/* Commitment Box - Exact Content Provided */}
            <div className="bg-white border border-[#C99A3D]/40 p-5 sm:p-8 rounded-xl shadow-md relative overflow-hidden">
              <div className="flex items-start gap-3.5 sm:gap-4">
                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-lg bg-[#1E0A4D] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 sm:w-6 h-5 sm:h-6 text-[#E6B955]" />
                </div>
                <div>
                  <span
                    className="text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[#C99A3D] font-bold block mb-1 sm:mb-1.5"
                    style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
                  >
                    OUR COMMITMENT IS SIMPLE:
                  </span>
                  <p
                    className="font-serif text-base sm:text-xl text-[#1E0A4D] font-bold leading-relaxed"
                    style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
                  >
                    To provide exceptional legal service, practical advice and trusted support whenever you need it.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Image Frame (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Decorative Gold Frame Accent */}
              <div className="absolute -inset-3 border border-[#C99A3D]/40 translate-x-2 translate-y-2 pointer-events-none hidden sm:block rounded-xl" />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl shadow-2xl bg-[#1E0A4D] border border-[#C99A3D]/40 group">
                <Image
                  src="/images/commitment-feature.webp"
                  alt="Bombay Lawyers Commitment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5 p-3.5 sm:p-4 bg-white/95 border border-[#C99A3D]/40 text-[#1E0A4D] rounded-lg shadow-xl flex items-center gap-3 backdrop-blur-md">
                  <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-lg bg-[#1E0A4D] flex items-center justify-center flex-shrink-0">
                    <HeartHandshake className="w-4 sm:w-5 h-4 sm:h-5 text-[#E6B955]" />
                  </div>
                  <div>
                    <span
                      className="text-[#C99A3D] text-[9px] sm:text-[10px] uppercase tracking-[0.18em] font-bold block"
                      style={{ fontFamily: 'var(--font-cinzel), serif' }}
                    >
                      TRUSTED LEGAL GUIDANCE
                    </span>
                    <p className="text-[11px] sm:text-xs text-[#555048] font-sans font-medium">
                      Clarity, Certainty &amp; Confidence across Australia.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
