"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export interface ArticleFAQItem {
  question: string;
  answer: string;
}

interface ArticleFAQProps {
  title?: string;
  items: ArticleFAQItem[];
}

export default function ArticleFAQ({
  title = "Frequently Asked Questions",
  items,
}: ArticleFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  if (!items || items.length === 0) return null;

  return (
    <div className="my-12 pt-8 border-t border-[#1A1A1A]/10">
      {/* FAQ Header styled matching the site's FAQ sections */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2.5 mb-2.5">
          <span className="w-5 h-[2px] bg-[#B39A6B]" />
          <span
            className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#8F7649] font-bold"
            style={{ fontFamily: "var(--font-cinzel), serif" }}
          >
            QUESTIONS &amp; ANSWERS
          </span>
        </div>
        <h2
          className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#151515] font-bold tracking-tight mb-2"
          style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
        >
          Frequently Asked <span className="italic font-normal text-[#8F7649]">Questions</span>
        </h2>
        <p
          className="text-xs sm:text-sm text-[#77736B] font-sans"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Quick answers to common questions and key considerations.
        </p>
      </div>

      {/* Accordion Items List */}
      <div className="space-y-3.5">
        {items.map((faq, idx) => {
          const isOpen = openIndex === idx;

          return (
            <div
              key={idx}
              className={`bg-white border rounded-xl overflow-hidden transition-all duration-300 ${
                isOpen
                  ? "border-[#B39A6B] ring-1 ring-[#B39A6B]/30 shadow-md"
                  : "border-[#1A1A1A]/10 hover:border-[#B39A6B]/50 shadow-xs"
              }`}
            >
              <button
                type="button"
                onClick={() => toggleAccordion(idx)}
                aria-expanded={isOpen}
                className="w-full p-4 sm:p-5 text-left flex items-start justify-between gap-4 focus:outline-none cursor-pointer select-none"
              >
                <div className="flex items-start gap-3.5 flex-1 pr-2">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                      isOpen
                        ? "bg-[#1E0A4D] text-[#E6B955]"
                        : "bg-[#B39A6B]/10 text-[#8F7649]"
                    }`}
                  >
                    <HelpCircle className="w-3.5 h-3.5 stroke-[2]" />
                  </div>
                  <span
                    className={`font-serif text-base sm:text-lg font-semibold leading-snug transition-colors ${
                      isOpen ? "text-[#1E0A4D]" : "text-[#151515]"
                    }`}
                    style={{
                      fontFamily: "var(--font-cormorant), serif",
                      fontWeight: 600,
                    }}
                  >
                    {faq.question}
                  </span>
                </div>

                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-transform duration-300 ${
                    isOpen
                      ? "rotate-180 bg-[#1E0A4D] text-[#E6B955]"
                      : "bg-[#FAF8F4] text-[#77736B]"
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-0 sm:px-6 border-t border-[#1A1A1A]/5">
                  <div className="flex items-start gap-3 pt-3.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#B39A6B] mt-2 flex-shrink-0" />
                    <p
                      className="text-sm sm:text-base text-[#555048] font-sans leading-relaxed"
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
    </div>
  );
}
