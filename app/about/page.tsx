import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import PrincipalSolicitorSection from "@/components/PrincipalSolicitorSection";
import OurPhilosophySection from "@/components/OurPhilosophySection";
import WhatWeDoSection from "@/components/WhatWeDoSection";
import WhyClientsChooseSection from "@/components/WhyClientsChooseSection";
import OurCommitmentSection from "@/components/OurCommitmentSection";
import TestimonialSlider from "@/components/TestimonialSlider";
import CTASection from "@/components/CTASection";
import { siteConfig } from "@/lib/data";
import { ArrowRight, Scale } from "lucide-react";

export const metadata: Metadata = {
  title: { absolute: "About Bombay Lawyers | Lawyers in Cranbourne, Melbourne" },
  description:
    "Meet the team at Bombay Lawyers - a boutique Cranbourne law firm helping clients across Australia, in person, by phone and video.",
  alternates: {
    canonical: "/about/",
  },
};

export default function AboutPage() {
  return (
    <>
      {/* 1. Page Hero */}
      <PageHero
        breadcrumbs={[{ label: "About Us" }]}
        eyebrow="ABOUT BOMBAY LAWYERS"
        title="Boutique by choice."
        italicWord="Results by commitment."
        description="Strategic counsel built around understanding the people behind every legal matter."
      />

      {/* 2. Our Story & Narrative (About Bombay Lawyers Text Section) */}
      <section className="pt-12 sm:pt-16 lg:pt-20 pb-8 sm:pb-10 lg:pb-12 bg-[#FAF8F4] border-b border-[#1A1A1A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          {/* Top Row: Narrative Content + Right-Side Showcase Visual */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Text Narrative & Action Buttons */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <SectionHeading
                eyebrow="OUR FIRM"
                title="About"
                italicWord="Bombay Lawyers"
                className="mb-6 sm:mb-8"
              />

              <div className="space-y-4 sm:space-y-5 text-sm sm:text-base md:text-lg text-[#555048] font-sans font-medium leading-relaxed" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
                <p>
                  At Bombay Lawyers, we believe legal advice should be more than just technical expertise. It should be practical, accessible and built around understanding the people behind every legal matter.
                </p>
                <p>
                  Whether you are protecting your family, growing a business, resolving a dispute, planning for the future or navigating a significant life transition, our role is to provide clear guidance, strategic advice and unwavering support every step of the way.
                </p>
                <p>
                  We are committed to helping individuals, families and businesses across Australia make informed decisions with confidence through trusted legal advice and personalised service.
                </p>
              </div>

              {/* Action Buttons: Book a Consultation | Speak to a Lawyer */}
              <div className="flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 mt-6 sm:mt-8">
                <Link
                  href="/contact"
                  style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-3.5 bg-[#1E0A4D] hover:bg-[#4E1F88] text-[#E6B955] text-xs uppercase tracking-[0.18em] font-bold transition-luxury shadow-md rounded-lg group text-center"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="w-4 h-4 text-[#E6B955] group-hover:translate-x-1 transition-transform flex-shrink-0" />
                </Link>

                <a
                  href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`}
                  style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 border border-[#1E0A4D]/30 hover:border-[#1E0A4D] text-[#1E0A4D] text-xs uppercase tracking-[0.18em] font-bold hover:bg-[#1E0A4D] hover:text-white transition-all rounded-lg group text-center"
                >
                  <span>Speak to a Lawyer</span>
                </a>
              </div>
            </div>

            {/* Right Column: Visual Showcase filling empty space */}
            <div className="lg:col-span-5 relative mt-4 lg:mt-0">
              <div className="relative mx-auto max-w-md lg:max-w-none w-full">
                {/* Symmetrical Outer Gold Frame Accent */}
                <div className="absolute -inset-3 sm:-inset-3.5 border border-[#C99A3D]/40 pointer-events-none hidden sm:block rounded-2xl" />

                <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-xl shadow-xl bg-[#1E0A4D] border border-[#C99A3D]/30">
                  <Image
                    src="/images/ab1.webp"
                    alt="Bombay Lawyers - Trusted Legal Counsel & Advocacy"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E0A4D]/85 via-[#1E0A4D]/20 to-transparent pointer-events-none" />

                  {/* Refined Bottom Badge */}
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 bg-[#1E0A4D]/90 backdrop-blur-md rounded-lg border border-[#C99A3D]/40 text-white flex items-center gap-3 shadow-lg">
                    <div className="w-9 h-9 rounded-lg bg-[#C99A3D]/20 border border-[#C99A3D]/40 flex items-center justify-center flex-shrink-0 text-[#E6B955]">
                      <Scale className="w-5 h-5 stroke-[1.75]" />
                    </div>
                    <div>
                      <p
                        className="text-xs sm:text-sm font-bold text-[#F5F1E8] font-serif leading-tight"
                        style={{ fontFamily: 'var(--font-cormorant), serif' }}
                      >
                        Boutique Client Advocacy
                      </p>
                      <p
                        className="text-[10px] text-[#E6B955] uppercase tracking-wider font-semibold mt-0.5"
                        style={{ fontFamily: 'var(--font-cinzel), serif' }}
                      >
                        Melbourne &bull; Victoria
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Three Philosophy Pillars - Full width (Commented out per user request) */}
          {/*
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 sm:mt-16 pt-8 sm:pt-10 border-t border-[#1A1A1A]/10 w-full">
            <div className="bg-white border border-[#C99A3D]/30 hover:border-[#C99A3D] p-6 sm:p-7 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 relative overflow-hidden group flex flex-col justify-between">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C99A3D] via-[#E6B955] to-[#C99A3D] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-[radial-gradient(circle,rgba(201,154,61,0.15)_0%,transparent_70%)] rounded-full pointer-events-none group-hover:scale-150 transition-transform duration-500" />
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#1E0A4D] border border-[#C99A3D]/40 text-[#E6B955] flex items-center justify-center mb-4 group-hover:bg-[#4E1F88] group-hover:scale-105 transition-all duration-300 shadow-md">
                  <Scale className="w-6 h-6 stroke-[1.75]" />
                </div>
                <h4 className="font-serif text-lg sm:text-xl text-[#1E0A4D] font-bold mb-2 tracking-tight group-hover:text-[#9B7B38] transition-colors" style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}>
                  Equitable Rigor
                </h4>
                <p className="text-xs sm:text-sm text-[#555048] font-sans font-medium leading-relaxed" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
                  Upholding the finest traditions of courtroom and statutory advocacy.
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#C99A3D]/30 hover:border-[#C99A3D] p-6 sm:p-7 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 relative overflow-hidden group flex flex-col justify-between">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C99A3D] via-[#E6B955] to-[#C99A3D] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-[radial-gradient(circle,rgba(201,154,61,0.15)_0%,transparent_70%)] rounded-full pointer-events-none group-hover:scale-150 transition-transform duration-500" />
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#1E0A4D] border border-[#C99A3D]/40 text-[#E6B955] flex items-center justify-center mb-4 group-hover:bg-[#4E1F88] group-hover:scale-105 transition-all duration-300 shadow-md">
                  <ShieldCheck className="w-6 h-6 stroke-[1.75]" />
                </div>
                <h4 className="font-serif text-lg sm:text-xl text-[#1E0A4D] font-bold mb-2 tracking-tight group-hover:text-[#9B7B38] transition-colors" style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}>
                  Complete Discretion
                </h4>
                <p className="text-xs sm:text-sm text-[#555048] font-sans font-medium leading-relaxed" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
                  Guarding client confidentiality with uncompromising fidelity.
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#C99A3D]/30 hover:border-[#C99A3D] p-6 sm:p-7 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 relative overflow-hidden group flex flex-col justify-between">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C99A3D] via-[#E6B955] to-[#C99A3D] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-[radial-gradient(circle,rgba(201,154,61,0.15)_0%,transparent_70%)] rounded-full pointer-events-none group-hover:scale-150 transition-transform duration-500" />
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#1E0A4D] border border-[#C99A3D]/40 text-[#E6B955] flex items-center justify-center mb-4 group-hover:bg-[#4E1F88] group-hover:scale-105 transition-all duration-300 shadow-md">
                  <Award className="w-6 h-6 stroke-[1.75]" />
                </div>
                <h4 className="font-serif text-lg sm:text-xl text-[#1E0A4D] font-bold mb-2 tracking-tight group-hover:text-[#9B7B38] transition-colors" style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}>
                  Commercial Focus
                </h4>
                <p className="text-xs sm:text-sm text-[#555048] font-sans font-medium leading-relaxed" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
                  Aligning legal strategy with pragmatic commercial objectives.
                </p>
              </div>
            </div>
          </div>
          */}
        </div>
      </section>

      {/* 3. Principal Solicitor Section */}
      <PrincipalSolicitorSection />

      {/* 4. Our Philosophy Section (Dark Theme) */}
      <OurPhilosophySection />

      {/* 5. What We Do Section */}
      <WhatWeDoSection />

      {/* 6. Why Clients Choose Bombay Lawyers */}
      <WhyClientsChooseSection />

      {/* 7. Our Commitment Section */}
      <OurCommitmentSection />

      {/* 8. Testimonials */}
      <TestimonialSlider />

      {/* 10. CTA */}
      <CTASection />
    </>
  );
}
