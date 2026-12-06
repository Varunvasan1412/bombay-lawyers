"use client";

import React, { useState } from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FamilyLawFAQSectionProps {
  className?: string;
}

export default function FamilyLawFAQSection({
  className = "",
}: FamilyLawFAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "Do I need to be separated before applying for divorce?",
      answer:
        "Generally, parties must be separated for at least 12 months before applying for divorce in Australia.",
    },
    {
      question: "What is considered in parenting arrangements?",
      answer:
        "The best interests of the child are the primary consideration in parenting matters.",
    },
    {
      question: "How is property divided after separation?",
      answer:
        "Property settlements consider various factors, including contributions made by each party and future needs.",
    },
    {
      question: "Do I have to go to court for a family law matter?",
      answer:
        "Not always. Many family law matters can be resolved through negotiation or mediation.",
    },
    {
      question: "Can grandparents apply to spend time with their grandchildren?",
      answer:
        "Yes. In some circumstances, grandparents may apply for orders relating to children.",
    },
    {
      question: "What is a Binding Financial Agreement?",
      answer:
        "A Binding Financial Agreement is a legal agreement that sets out how assets and financial matters will be managed.",
    },
    {
      question: "How long does a divorce take?",
      answer:
        "The timeframe depends on individual circumstances and court processing times.",
    },
    {
      question: "Can I relocate with my child after separation?",
      answer:
        "Relocation involving children may require agreement between parents or court approval.",
    },
    {
      question: "What if my former partner refuses to cooperate?",
      answer:
        "Legal options may be available, including mediation, negotiations and court applications.",
    },
    {
      question: "How much does a family lawyer cost?",
      answer:
        "Costs vary depending on the complexity of the matter and the services required.",
    },
  ];

  const toggleFAQ = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      className={`py-16 sm:py-24 lg:py-32 bg-[#1E0A4D] text-white relative overflow-hidden border-b border-[#C99A3D]/25 ${className}`}
    >
      {/* Background Pattern & Dark Ambient Radial Gold Lighting */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-15 mix-blend-luminosity">
        <Image
          src="/images/commitment-pattern.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#160833] via-[#1E0A4D] to-[#160833] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,154,61,0.18)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="PRACTICE FAQS"
          title="Frequently Asked"
          italicWord="Questions"
          theme="dark"
          align="center"
          subtitle="Common inquiries regarding procedures, statutory timelines, and family law options."
          className="mb-12 sm:mb-16"
        />

        {/* 10 Accordion Questions 2-Column Dark Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <details
                key={idx}
                open={isOpen}
                className="group bg-[#260D59]/90 border border-[#C99A3D]/40 hover:border-[#E6B955] rounded-xl transition-all duration-300 p-5 sm:p-6 [&_summary::-webkit-details-marker]:hidden cursor-pointer shadow-xl backdrop-blur-md relative overflow-hidden self-start"
              >
                {/* Subtle Top Gold Accent Line on Hover / Active */}
                <div className={`absolute top-0 left-0 right-0 h-[2.5px] bg-[#C99A3D] transition-opacity ${isOpen ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} />

                <summary
                  onClick={(e) => {
                    e.preventDefault();
                    toggleFAQ(idx);
                  }}
                  className="flex items-center justify-between text-base sm:text-lg font-serif font-bold text-white focus:outline-none select-none"
                >
                  <div className="flex items-center gap-3.5 pr-4">
                    <div className="w-8 h-8 rounded-lg bg-[#1E0A4D] border border-[#C99A3D]/50 text-[#E6B955] flex items-center justify-center flex-shrink-0 shadow-sm">
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <span
                      className={`transition-colors ${isOpen ? "text-[#E6B955]" : "group-hover:text-[#E6B955]"}`}
                      style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 700 }}
                    >
                      {faq.question}
                    </span>
                  </div>
                  <span className={`text-[#E6B955] text-2xl font-light transition-transform duration-300 flex-shrink-0 ${isOpen ? "rotate-45" : "rotate-0"}`}>
                    +
                  </span>
                </summary>

                {isOpen && (
                  <div
                    className="mt-4 pt-4 border-t border-[#C99A3D]/20 text-xs sm:text-sm text-neutral-300 font-sans leading-relaxed animate-fadeIn"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {faq.answer}
                  </div>
                )}
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
