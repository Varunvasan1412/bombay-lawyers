"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, ShieldAlert } from "lucide-react";
import SectionHeading from "./SectionHeading";

interface FAQItem {
  question: string;
  answer: string;
}

const litigationFaqs: FAQItem[] = [
  {
    question: "What is litigation?",
    answer:
      "Litigation is the process of resolving disputes through formal court proceedings when parties cannot reach an agreement.",
  },
  {
    question: "Do all disputes end up in Court?",
    answer:
      "No. Many disputes are resolved through negotiation, mediation or alternative dispute resolution processes.",
  },
  {
    question: "What is mediation?",
    answer:
      "Mediation is a structured process where an independent mediator helps parties reach a mutually acceptable resolution.",
  },
  {
    question: "How long does litigation take?",
    answer:
      "Timeframes vary depending on the complexity of the dispute, court schedules and the willingness of parties to negotiate.",
  },
  {
    question: "Can legal costs be recovered?",
    answer:
      "In some circumstances, courts may order one party to contribute to the other party's legal costs.",
  },
  {
    question: "What should I do if I receive a Letter of Demand?",
    answer:
      "Seek legal advice as soon as possible to understand your rights, obligations and available options.",
  },
  {
    question: "Can businesses recover unpaid debts?",
    answer:
      "Yes. Various legal options may be available depending on the circumstances and amount involved.",
  },
  {
    question: "What is alternative dispute resolution?",
    answer:
      "Alternative Dispute Resolution (ADR) refers to methods such as negotiation, mediation and arbitration used to resolve disputes without court proceedings.",
  },
  {
    question: "When should I engage a litigation lawyer?",
    answer:
      "Early legal advice can often improve outcomes and reduce the risk of disputes escalating.",
  },
  {
    question: "How much does litigation cost?",
    answer:
      "Costs depend on the complexity of the matter, the amount in dispute and the steps required to resolve it.",
  },
];

interface LitigationFAQSectionProps {
  className?: string;
}

export default function LitigationFAQSection({
  className = "",
}: LitigationFAQSectionProps) {
  // Single accordion open index state: when one item is opened, others close automatically
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section className={`py-16 sm:py-20 lg:py-28 bg-[#FAF8F4] border-b border-[#1A1A1A]/10 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <SectionHeading
          eyebrow="LITIGATION & DISPUTE FAQS"
          title="Frequently Asked"
          italicWord="Questions"
          subtitle="Clear answers regarding dispute processes, court representation, legal costs, and alternative dispute resolution."
          align="center"
          className="mb-12 sm:mb-16"
        />

        {/* 2-Column Accordion FAQ Grid (1-col on mobile, 2-cols on tablet/desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-start">
          {litigationFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className={`bg-white border transition-all duration-300 rounded-xl overflow-hidden shadow-xs self-start ${
                  isOpen
                    ? "border-[#B39A6B] ring-1 ring-[#B39A6B]/30 shadow-md"
                    : "border-[#1A1A1A]/10 hover:border-[#B39A6B]/50"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer select-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3.5 pr-2">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#1E0A4D] text-[#E6B955]"
                          : "bg-[#B39A6B]/10 text-[#8F7649]"
                      }`}
                    >
                      <HelpCircle className="w-4 h-4 stroke-[2]" />
                    </div>
                    <span
                      className="font-serif text-base sm:text-lg font-semibold text-[#151515] leading-snug"
                      style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 600 }}
                    >
                      {faq.question}
                    </span>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? "rotate-180 bg-[#1E0A4D] text-[#E6B955]"
                        : "bg-[#FAF8F4] text-[#77736B]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* FAQ Answer Body with Smooth Collapse */}
                {isOpen && (
                  <div className="px-5 pb-6 pt-2 sm:px-6 sm:pb-6 border-t border-[#1A1A1A]/5 animate-fadeIn">
                    <div className="flex items-start gap-3 pt-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#B39A6B] mt-2 flex-shrink-0" />
                      <p
                        className="text-xs sm:text-sm text-[#555048] font-sans leading-relaxed font-normal"
                        style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                      >
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Legal Advisory Callout Note */}
        <div className="mt-10 sm:mt-14 p-5 sm:p-6 bg-[#1E0A4D]/5 border border-[#1E0A4D]/15 rounded-xl flex items-start sm:items-center gap-4 max-w-4xl mx-auto">
          <div className="w-10 h-10 rounded-full bg-[#1E0A4D] text-[#E6B955] flex items-center justify-center flex-shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h4 
              className="font-serif text-sm sm:text-base font-semibold text-[#151515]"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Facing an Active Dispute or Court Claim?
            </h4>
            <p 
              className="text-xs text-[#555048] font-sans mt-0.5"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Early legal advice can prevent disputes from escalating. Contact Bombay Lawyers for strategic dispute counsel.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
