import React from "react";
import Link from "next/link";
import { ArrowRight, Phone, ShieldCheck, Clock, Award } from "lucide-react";
import { siteConfig } from "@/lib/data";

interface CTASectionProps {
  eyebrow?: string;
  title?: React.ReactNode;
  paragraph1?: string;
  paragraph2?: string;
  buttonText?: string;
  buttonHref?: string;
  className?: string;
}

export default function CTASection({
  eyebrow = "CONFIDENTIAL CONSULTATION",
  title = (
    <>
      Let&apos;s Discuss How We{" "}
      <span className="italic font-bold text-[#E6B955]">
        Can Help.
      </span>
    </>
  ),
  paragraph1 = "Whether you need legal advice for yourself, your family or your business, Bombay Lawyers is here to help.",
  paragraph2 = "Our team is committed to providing practical legal solutions tailored to your circumstances and goals.",
  buttonText = "Book a Consultation Today",
  buttonHref = "/contact",
  className = "",
}: CTASectionProps) {
  return (
    <section className={`py-12 sm:py-16 lg:py-24 bg-[#F8F6F3] border-t border-[#EAE3D4] relative overflow-hidden ${className}`}>
      {/* Background Subtle Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,154,61,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Luxury Dark Banner Card */}
        <div className="relative rounded-2xl bg-[#1E0A4D] text-white p-5 sm:p-10 lg:p-16 border border-[#C99A3D]/40 shadow-[0_20px_50px_rgba(30,10,77,0.35)] overflow-hidden">
          {/* Subtle Ambient Radial Gold Glow within Card */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,154,61,0.2)_0%,transparent_60%)] pointer-events-none" />

          {/* Subtle Geometric Circle Accents */}
          <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full border border-[#C99A3D]/20 pointer-events-none hidden sm:block" />
          <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full border border-[#C99A3D]/15 pointer-events-none hidden sm:block" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
            {/* Left Content (7 cols) */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2.5 mb-3 sm:mb-4">
                <span className="w-5 sm:w-6 h-[2px] bg-[#C99A3D]" />
                <span
                  className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#E6B955] font-bold"
                  style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
                >
                  {eyebrow}
                </span>
              </div>

              {/* Title */}
              <h2
                className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.12] mb-4 sm:mb-5"
                style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
              >
                {title}
              </h2>

              {/* Subtitle / Paragraphs */}
              <div
                className="text-neutral-200 font-sans text-xs sm:text-sm md:text-base leading-relaxed mb-6 sm:mb-8 max-w-xl font-medium space-y-2.5 sm:space-y-3"
                style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
              >
                {paragraph1 && <p>{paragraph1}</p>}
                {paragraph2 && <p>{paragraph2}</p>}
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-xs text-neutral-300 font-sans border-t border-white/10 pt-5 sm:pt-6 w-full">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#E6B955] flex-shrink-0" />
                  <span className="font-medium text-neutral-200">100% Confidential</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#E6B955] flex-shrink-0" />
                  <span className="font-medium text-neutral-200">24/7 Urgent Response</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#E6B955] flex-shrink-0" />
                  <span className="font-medium text-neutral-200">Direct Partner Oversight</span>
                </div>
              </div>
            </div>

            {/* Right Action Column (5 cols) */}
            <div className="lg:col-span-5 flex flex-col items-stretch lg:items-end justify-center">
              <div className="w-full max-w-md bg-[#260D59]/90 border border-[#C99A3D]/40 p-5 sm:p-8 rounded-xl shadow-xl space-y-3.5 sm:space-y-4 backdrop-blur-md">
                <div className="text-center lg:text-left">
                  <span
                    className="text-[10px] uppercase tracking-[0.2em] text-[#E6B955] font-bold block mb-1"
                    style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
                  >
                    DIRECT CONSULTATION
                  </span>
                  <p className="text-xs text-neutral-300 font-medium">
                    Speak directly with our senior legal team across Australia.
                  </p>
                </div>

                {/* Primary CTA Button */}
                <Link
                  href={buttonHref}
                  style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
                  className="w-full inline-flex items-center justify-center gap-2.5 sm:gap-3 px-5 sm:px-6 py-3.5 sm:py-4 bg-[#C99A3D] hover:bg-[#E6B955] text-[#1E0A4D] text-xs uppercase tracking-[0.16em] sm:tracking-[0.18em] font-bold transition-all duration-300 shadow-lg rounded-lg group text-center"
                >
                  <span>{buttonText}</span>
                  <ArrowRight className="w-4 h-4 text-[#1E0A4D] group-hover:translate-x-1 transition-transform flex-shrink-0" />
                </Link>

                {/* Direct Phone Call Button */}
                <a
                  href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`}
                  style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 border border-[#C99A3D]/50 hover:border-[#E6B955] text-[#E6B955] hover:bg-white/5 text-xs uppercase tracking-[0.16em] sm:tracking-[0.18em] font-bold transition-all duration-300 rounded-lg group text-center"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E6B955] flex-shrink-0" />
                  <span>Call {siteConfig.phone}</span>
                </a>

                {/* Tagline Footer */}
                <p className="text-[10px] text-center text-[#E6B955] font-sans font-semibold pt-1 uppercase tracking-wider">
                  Trusted Legal Advice. Practical Solutions. Lasting Relationships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
