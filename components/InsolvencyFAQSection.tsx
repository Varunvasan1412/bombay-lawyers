"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, ShieldAlert } from "lucide-react";
import SectionHeading from "./SectionHeading";

interface FAQItem {
  question: string;
  answer: string;
}

const insolvencyFaqs: FAQItem[] = [
  {
    question: "What is insolvency?",
    answer:
      "A business is generally considered insolvent when it is unable to pay its debts as and when they become due and payable.",
  },
  {
    question: "What should I do if my business is experiencing financial difficulties?",
    answer:
      "Seek legal and financial advice as early as possible. Early intervention often creates more opportunities for restructuring and recovery.",
  },
  {
    question: "What are a director's obligations during insolvency?",
    answer:
      "Directors must act in accordance with their legal duties and take steps to avoid insolvent trading.",
  },
  {
    question: "What is voluntary administration?",
    answer:
      "Voluntary administration is a formal process that may allow a business to restructure or maximise returns to creditors.",
  },
  {
    question: "Can creditors recover debts from insolvent companies?",
    answer:
      "Recovery options depend on the circumstances and may involve insolvency processes, negotiations or legal proceedings.",
  },
  {
    question: "What is a statutory demand?",
    answer:
      "A statutory demand is a formal legal demand for payment issued to a company.",
  },
  {
    question: "What is bankruptcy?",
    answer:
      "Bankruptcy is a legal process available to individuals who are unable to pay their debts.",
  },
  {
    question: "Can a business recover from financial distress?",
    answer:
      "In many cases, early restructuring and strategic advice can improve the prospects of business recovery.",
  },
  {
    question: "What is insolvent trading?",
    answer:
      "Insolvent trading occurs when company directors allow a company to incur debts while insolvent.",
  },
  {
    question: "How much does insolvency advice cost?",
    answer:
      "Costs depend on the complexity of the matter and the services required.",
  },
];

interface InsolvencyFAQSectionProps {
  className?: string;
}

export default function InsolvencyFAQSection({
  className = "",
}: InsolvencyFAQSectionProps) {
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
          eyebrow="INSOLVENCY & RESTRUCTURING FAQS"
          title="Frequently Asked"
          italicWord="Questions"
          subtitle="Clear answers regarding corporate restructuring, director duties, creditor demands, and personal bankruptcy."
          align="center"
          className="mb-12 sm:mb-16"
        />

        {/* 2-Column Accordion FAQ Grid (1-col on mobile, 2-cols on tablet/desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-start">
          {insolvencyFaqs.map((faq, idx) => {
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
              Facing Urgent Financial Pressure or Statutory Demands?
            </h4>
            <p 
              className="text-xs text-[#555048] font-sans mt-0.5"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Strict statutory timeframes apply to insolvency notices. Contact Bombay Lawyers immediately for urgent advice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
