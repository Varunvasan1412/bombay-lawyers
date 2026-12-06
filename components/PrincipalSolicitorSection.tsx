import React from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { Award, CheckCircle2, Quote, Scale, ShieldCheck } from "lucide-react";

interface PrincipalSolicitorSectionProps {
  className?: string;
}

export default function PrincipalSolicitorSection({ className = "" }: PrincipalSolicitorSectionProps) {
  return (
    <section className={`pt-8 sm:pt-10 lg:pt-14 pb-12 sm:pb-16 lg:pb-24 bg-[#FAF8F4] border-b border-[#1A1A1A]/10 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <SectionHeading
          eyebrow="LEADERSHIP"
          title="Meet Our"
          italicWord="Principal Solicitor"
          subtitle="Legal Advice Grounded in Experience and Understanding"
          className="mb-8 sm:mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Left Column: Portrait Image & Qualifications (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-8">
            {/* Portrait Frame */}
            <div className="relative aspect-[3/4] w-full max-w-md lg:max-w-none mx-auto overflow-hidden rounded-2xl shadow-2xl bg-[#1E0A4D] border-2 border-[#C99A3D]/40">
              <Image
                src="/images/author.webp"
                alt="Monalisa Singh, Principal Solicitor, Bombay Lawyers"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E0A4D]/85 via-transparent to-transparent pointer-events-none" />

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 border-t border-[#C99A3D]/30 pt-3 sm:pt-4 text-white">
                <span
                  className="text-[#E6B955] text-lg sm:text-xl font-bold block"
                  style={{ fontFamily: 'var(--font-cormorant), serif' }}
                >
                  Monalisa Singh
                </span>
                <p
                  className="text-[11px] sm:text-xs text-neutral-300 font-bold uppercase tracking-[0.16em] mt-0.5"
                  style={{ fontFamily: 'var(--font-cinzel), serif' }}
                >
                  Principal Solicitor &amp; Founder
                </p>
              </div>
            </div>

            {/* Qualifications & Professional Memberships Card */}
            <div className="bg-white border border-[#C99A3D]/30 p-5 sm:p-8 rounded-xl shadow-md max-w-md lg:max-w-none mx-auto w-full">
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[#1A1A1A]/10">
                <Award className="w-5 h-5 text-[#C99A3D]" />
                <h3
                  className="font-serif text-base sm:text-lg text-[#1E0A4D] font-bold"
                  style={{ fontFamily: 'var(--font-cormorant), serif' }}
                >
                  Qualifications &amp; Memberships
                </h3>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-[#555048] font-sans font-medium">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C99A3D] flex-shrink-0 mt-0.5" />
                  <span>Principal Solicitor, Bombay Lawyers</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C99A3D] flex-shrink-0 mt-0.5" />
                  <span>Admitted to Practice in High Court &amp; Supreme Courts of Australia</span>
                </li>

              </ul>
            </div>
          </div>

          {/* Right Column: Narrative & Quote Block (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            {/* Story Paragraphs */}
            <div
              className="space-y-4 sm:space-y-5 text-sm sm:text-base md:text-lg text-[#555048] font-sans font-medium leading-relaxed"
              style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
            >
              <p>
                Bombay Lawyers is led by Principal Solicitor <strong className="text-[#1E0A4D] font-semibold">Monalisa</strong>, whose professional journey is built on a strong commitment to serving clients with integrity, professionalism and genuine care.
              </p>
              <p>
                Originally from Punjab, India, Monalisa has called Australia home for more than 15 years. Having built a life, career and family in Australia, Monalisa understands the opportunities, challenges and experiences that many individuals, families and business owners encounter while establishing themselves and pursuing their goals.
              </p>
              <p>
                This unique perspective allows Monalisa to connect with people from diverse backgrounds while providing practical legal advice that reflects both professional expertise and a genuine understanding of the realities clients face.
              </p>
              <p>
                Over the years, Monalisa has worked closely with individuals, families, professionals and businesses across a wide range of legal matters. The firm&apos;s approach is built on listening first, understanding each client&apos;s circumstances and developing tailored solutions that align with their personal and commercial objectives.
              </p>
              <p>
                Clients value Monalisa&apos;s approachable nature, clear communication and commitment to delivering advice that is practical, strategic and focused on achieving meaningful outcomes.
              </p>
              <p className="text-[#1E0A4D] font-semibold pt-1">
                At Bombay Lawyers, every client matters, every situation is unique and every legal matter receives the attention it deserves.
              </p>
            </div>

            {/* Quote Block */}
            <div className="mt-8 sm:mt-10 relative bg-[#1E0A4D] text-white p-5 sm:p-8 rounded-xl border border-[#C99A3D]/40 shadow-xl overflow-hidden">
              <Quote className="absolute -bottom-4 -right-4 w-20 sm:w-28 h-20 sm:h-28 text-white/5 pointer-events-none" />
              <div className="relative z-10">
                <p
                  className="font-serif italic text-base sm:text-xl text-[#F5F1E8] leading-relaxed mb-4"
                  style={{ fontFamily: 'var(--font-cormorant), serif' }}
                >
                  &ldquo;I believe the best legal advice begins with understanding people. Every client has a story, unique circumstances and important goals. Taking the time to listen allows us to provide advice that is not only legally sound, but genuinely valuable.&rdquo;
                </p>
                <div className="border-t border-[#C99A3D]/30 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span
                    className="text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#E6B955] font-bold"
                    style={{ fontFamily: 'var(--font-cinzel), serif' }}
                  >
                    — Monalisa, Principal Solicitor
                  </span>
                  <Scale className="w-4 h-4 text-[#C99A3D] hidden sm:block" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
