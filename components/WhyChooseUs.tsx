import React from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";

export default function WhyChooseUs() {
  const founderPrinciples = [
    {
      title: "Direct Partner Oversight",
      description:
        "Senior practitioners directly manage your matter from inception through to resolution.",
      iconSvg: (
        <svg className="w-5 h-5 fill-[#C99A3D]" viewBox="0 0 24 24">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
        </svg>
      ),
    },
    {
      title: "Pragmatic Legal Strategy",
      description:
        "Actionable commercial solutions tailored to your unique goals and realities.",
      iconSvg: (
        <svg className="w-5 h-5 fill-[#C99A3D]" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
        </svg>
      ),
    },
    {
      title: "Uncompromising Integrity",
      description:
        "Strict confidentiality, transparent fee structures, and honest risk assessments.",
      iconSvg: (
        <svg className="w-5 h-5 fill-[#C99A3D]" viewBox="0 0 24 24">
          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 6h2v2h-2V7zm0 4h2v6h-2v-6z" />
        </svg>
      ),
    },
    {
      title: "Proven Courtroom Acumen",
      description:
        "18 years of experience in the Supreme Court and 5 years in the legal system.",
      iconSvg: (
        <svg className="w-5 h-5 fill-[#C99A3D]" viewBox="0 0 24 24">
          <path d="M12 2l2.4 7.4h7.6l-6.2 4.5 2.4 7.4-6.2-4.5-6.2 4.5 2.4-7.4-6.2-4.5h7.6z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#1E0A4D] text-white border-b border-[#C99A3D]/20 relative overflow-hidden">
      {/* Subtle Ambient Radial Gold Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,154,61,0.12)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Text: Section Header & 4 Concise Principle Cards */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <SectionHeading
              eyebrow="MEET THE FOUNDER"
              title="Leadership built on"
              italicWord="trust & conviction."
              subtitle="With 18 years of experience in corporate sector and 5 years in Australian Legal Sector, Monalisa established Bombay Lawyers to deliver tier-one legal expertise with personal boutique dedication."
              // subtitle="With over 18 years of Australian legal experience, Monalisa established Bombay Lawyers to deliver tier-one legal expertise with personal boutique dedication."
              theme="dark"
              className="mb-8"
            />

            {/* Grid of 4 Concise Principle Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {founderPrinciples.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-[#260D59]/80 border border-[#C99A3D]/30 hover:border-[#E6B955] transition-all duration-300 shadow-md hover:shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-[#C99A3D]/15 flex items-center justify-center flex-shrink-0">
                        {item.iconSvg}
                      </div>
                      <h4
                        className="font-serif text-base text-white font-bold leading-snug"
                        style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 700 }}
                      >
                        {item.title}
                      </h4>
                    </div>
                    <p
                      className="text-xs text-neutral-300 font-sans font-medium leading-relaxed"
                      style={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 500 }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual: Founder Portrait Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Decorative Gold Frame Accent - symmetrically centered */}
              <div className="absolute -inset-3 sm:-inset-3.5 border border-[#C99A3D]/50 pointer-events-none hidden sm:block rounded-2xl" />

              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl shadow-2xl bg-[#160833] border border-[#C99A3D]/40">
                <Image
                  src="/images/author.webp"
                  alt="Monalisa Singh- Founder & Principal Solicitor"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#160833]/90 via-[#160833]/20 to-transparent pointer-events-none" />

                {/* Name & Title Overlay */}
                <div className="absolute bottom-5 left-5 right-5 p-4 bg-[#160833]/95 border border-[#C99A3D]/50 text-white rounded-lg backdrop-blur-md shadow-2xl text-center">
                  <span
                    className="text-[#E6B955] text-xs sm:text-sm uppercase tracking-[0.22em] font-bold block mb-1"
                    style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
                  >
                    Monalisa Singh
                  </span>
                  <h3
                    className="font-serif text-sm sm:text-base text-white/90 font-bold uppercase tracking-wider"
                    style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
                  >
                    Founder &amp; Principal Solicitor
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
