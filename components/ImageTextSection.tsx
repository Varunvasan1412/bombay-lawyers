import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function ImageTextSection() {
  return (
    <section className="py-24 lg:py-32 bg-[#FAF8F4] border-b border-[#1A1A1A]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Large Editorial Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden shadow-2xl bg-[#151515]">
              <Image
                src="/images/home-image-1.webp"
                alt="Bombay Lawyers Chambers & Boardroom Advisory"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151515]/50 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Subtle floating badge */}
            <div className="absolute -bottom-6 -right-4 sm:right-6 bg-[#151515] text-[#F5F1E8] p-6 border border-[#B39A6B]/40 shadow-xl max-w-[260px] hidden sm:block">
              <span className="font-serif text-2xl text-[#B39A6B] block mb-1">
                Tier-1 Rigor
              </span>
              <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                Boutique attention paired with national dispute and transaction capability.
              </p>
            </div>
          </div>

          {/* Right Asymmetric Editorial Content */}
          <div className="lg:col-span-6 flex flex-col justify-center lg:pl-6">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-6 h-[2px] bg-[#C99A3D]" />
              <span
                className="text-xs sm:text-sm uppercase tracking-[0.24em] text-[#C99A3D] font-bold"
                style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
              >
                OUR EXPERTISE
              </span>
            </div>

            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E0A4D] tracking-tight leading-[1.12] mb-6"
              style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
            >
              Legal advice built around your{" "}
              <span className="italic font-bold text-[#C99A3D]">
                circumstances.
              </span>
            </h2>

            <p className="text-[#555048] font-sans text-base leading-relaxed mb-6">
              Every client arrives with a distinctive set of priorities, pressures, and commercial realities. We reject templated counsel, instead developing bespoke legal roadmaps that balance immediate tactical imperatives with lasting institutional protection.
            </p>

            <p className="text-[#555048] font-sans text-base leading-relaxed mb-8">
              Whether orchestrating a complex cross-border migration strategy, negotiating sensitive shareholder agreements, or defending critical commercial assets in court, our partners remain actively accessible at every phase.
            </p>

            {/* Key Differentiators mini list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-10 pb-8 border-b border-[#1A1A1A]/10 text-xs font-sans font-medium text-[#1A1A1A]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#B39A6B] flex-shrink-0" />
                <span>Partner-led matter management</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#B39A6B] flex-shrink-0" />
                <span>Transparent fixed-phase billing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#B39A6B] flex-shrink-0" />
                <span>Supreme & Federal Court acumen</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#B39A6B] flex-shrink-0" />
                <span>Discreet personal representation</span>
              </div>
            </div>

            {/* CTA */}
            <div>
              <Link
                href="/practice-areas"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#151515] text-[#F5F1E8] text-xs font-sans uppercase tracking-[0.16em] font-medium hover:bg-[#B39A6B] hover:text-[#151515] transition-luxury shadow-md group"
              >
                <span>View Practice Areas</span>
                <ArrowRight className="w-4 h-4 text-[#B39A6B] group-hover:text-[#151515] group-hover:translate-x-1 transition-all" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
