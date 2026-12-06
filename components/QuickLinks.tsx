import React from "react";
import Image from "next/image";
import { ExternalLink, Scale, BookOpen } from "lucide-react";
import SectionHeading from "./SectionHeading";

interface QuickLinkItem {
  title: string;
  url: string;
  source: string;
}

export default function QuickLinks() {
  const migrationAndPropertyLinks: QuickLinkItem[] = [
    // {
    //   title: "Code of conduct",
    //   url: "https://www.mara.gov.au/tools-for-agents-subsite/Files/code-of-conduct-march-2022-guidance.pdf",
    //   source: "mara.gov.au",
    // },
    {
      title: "Migration Act 1958 (Cth)",
      url: "https://www.legislation.gov.au/C1958A00062/2020-10-15/text",
      source: "legislation.gov.au",
    },
    {
      title: "Consumer guide for migration matters",
      url: "https://www.mara.gov.au/get-help-visa-subsite/FIles/consumer_guide_english.pdf",
      source: "mara.gov.au",
    },
    {
      title: "Property matters",
      url: "https://www.legislation.vic.gov.au/in-force/acts/property-law-act-1958/141",
      source: "legislation.vic.gov.au",
    },
  ];

  const familyAndProbateLinks: QuickLinkItem[] = [
    {
      title: "Family Law Act",
      url: "https://www.legislation.gov.au/C2004A00275/2019-03-10/text",
      source: "legislation.gov.au",
    },
    {
      title: "Best interest of Children under Family Law",
      url: "https://www.ag.gov.au/families-and-marriage/families/children-and-family-law",
      source: "ag.gov.au",
    },
    {
      title: "Before you file – pre-action procedure for parenting cases",
      url: "https://www.fcfcoa.gov.au/fl/pubs/pre-action-parenting",
      source: "fcfcoa.gov.au",
    },
    {
      title: "Wills and Probate search",
      url: "https://prov.vic.gov.au/explore-collection/explore-topic/wills-and-probates",
      source: "prov.vic.gov.au",
    },
  ];

  return (
    <section
      id="quick-links"
      className="py-12 sm:py-16 lg:py-20 bg-[#FAF8F4] border-t border-[#EAE3D4] relative overflow-hidden"
    >
      {/* Background Ambient Radial Gold Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,154,61,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Heading */}
        <SectionHeading
          disclaimer="“Liability Limited by a scheme approved under Professional Standards Legislation.”"
          afterDisclaimer={
            <div className="flex flex-col items-center gap-3 mb-5">
              <p
                className="text-sm sm:text-base md:text-lg font-bold leading-snug text-[#1E0A4D]"
                style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 700 }}
              >
                Bombay Lawyers is a member of the Law Institute of Victoria
              </p>
              <Image
                src="/images/liv-member-logo.png"
                alt="Law Institute of Victoria – LIV Member 2026/27"
                width={643}
                height={307}
                className="h-14 sm:h-16 md:h-20 w-auto"
              />
            </div>
          }
          title="Quick"
          italicWord="Links"
          align="center"
          subtitle="Direct access to official Australian legislation, regulatory guides, and statutory consumer resources."
          className="mb-8 sm:mb-12"
        />

        {/* 2-Column Responsive Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-start">
          {/* Card 1: Migration & Property Law */}
          <div className="bg-white border border-[#C99A3D]/30 p-5 sm:p-7 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
            <div>
              <div className="flex items-center gap-3 pb-3 mb-4 border-b border-[#1A1A1A]/10">
                <div className="w-8 h-8 rounded-lg bg-[#1E0A4D] text-[#E6B955] flex items-center justify-center flex-shrink-0">
                  <Scale className="w-4 h-4" />
                </div>
                <div>
                  <h3
                    className="font-serif text-base sm:text-lg font-bold text-[#1E0A4D]"
                    style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 700 }}
                  >
                    Migration &amp; Property Law
                  </h3>
                  <p className="text-[11px] font-sans text-neutral-500 font-medium">
                    Statutory acts &amp; consumer guidance
                  </p>
                </div>
              </div>              <div className="space-y-2.5">
                {migrationAndPropertyLinks.map((item, idx) => (
                  <a
                    key={idx}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-3 p-3 rounded-xl border border-neutral-200/80 hover:border-[#C99A3D] bg-[#FAF8F4]/50 hover:bg-[#FAF8F4] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex items-start gap-2.5 min-w-0 flex-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C99A3D] group-hover:scale-125 transition-transform flex-shrink-0 mt-1.5" />
                      <span
                        className="text-xs sm:text-sm font-sans font-medium text-[#1E0A4D] group-hover:text-[#9B7B38] transition-colors leading-snug"
                        style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                      >
                        {item.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 pt-0.5">
                      <span className="hidden sm:inline-block text-[10px] uppercase tracking-wider font-sans text-neutral-400 group-hover:text-[#9B7B38] transition-colors">
                        {item.source}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#C99A3D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform flex-shrink-0" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Family Law, Parenting & Probate */}
          <div className="bg-white border border-[#C99A3D]/30 p-5 sm:p-7 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
            <div>
              <div className="flex items-center gap-3 pb-3 mb-4 border-b border-[#1A1A1A]/10">
                <div className="w-8 h-8 rounded-lg bg-[#1E0A4D] text-[#E6B955] flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h3
                    className="font-serif text-base sm:text-lg font-bold text-[#1E0A4D]"
                    style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 700 }}
                  >
                    Family Law &amp; Estate Administration
                  </h3>
                  <p className="text-[11px] font-sans text-neutral-500 font-medium">
                    Common wealth legislation &amp; court procedures
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {familyAndProbateLinks.map((item, idx) => (
                  <a
                    key={idx}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-3 p-3 rounded-xl border border-neutral-200/80 hover:border-[#C99A3D] bg-[#FAF8F4]/50 hover:bg-[#FAF8F4] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex items-start gap-2.5 min-w-0 flex-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C99A3D] group-hover:scale-125 transition-transform flex-shrink-0 mt-1.5" />
                      <span
                        className="text-xs sm:text-sm font-sans font-medium text-[#1E0A4D] group-hover:text-[#9B7B38] transition-colors leading-snug"
                        style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                      >
                        {item.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 pt-0.5">
                      <span className="hidden sm:inline-block text-[10px] uppercase tracking-wider font-sans text-neutral-400 group-hover:text-[#9B7B38] transition-colors">
                        {item.source}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#C99A3D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform flex-shrink-0" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
