"use client";

import React, { useState } from "react";
import SectionHeading from "./SectionHeading";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const immigrationFaqs: FAQItem[] = [
  {
    question: "Can you help with visa applications?",
    answer:
      "Yes. We assist with a broad range of visa applications, including student visas, partner visas, parent visas, visitor visas, skilled migration and employer-sponsored visas.",
  },
  {
    question:
      "What is the difference between an immigration lawyer and a migration agent?",
    answer:
      "Immigration lawyers are qualified legal practitioners who can provide legal advice and representation on complex immigration matters. Migration advice in Australia is regulated, and our immigration services include support from MARA-registered migration professionals where required.",
  },
  {
    question: "Can you help if my visa has been refused?",
    answer:
      "Yes. Depending on your circumstances, you may have review rights through the Administrative Review Tribunal (ART) or alternative visa pathways available.",
  },
  {
    question: "Can employers sponsor overseas workers?",
    answer:
      "Yes. Eligible Australian businesses may sponsor overseas workers under various employer-sponsored migration programs.",
  },
  {
    question: "Can you assist with Australian citizenship applications?",
    answer:
      "Yes. We assist eligible applicants with citizenship applications and related immigration matters.",
  },
];

export default function ImmigrationFAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 lg:py-28 bg-[#FAF8F4] border-b border-[#1A1A1A]/10">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <SectionHeading
          eyebrow="IMMIGRATION FAQS"
          title="Frequently Asked"
          italicWord="Questions"
          subtitle="Common questions regarding Australian visas, refusal appeals, employer sponsorship, and citizenship."
          align="center"
          className="mb-14"
        />

        <div className="space-y-4">
          {immigrationFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`border transition-all duration-300 ${
                  isOpen
                    ? "bg-white border-[#B39A6B] shadow-md"
                    : "bg-white/80 border-[#1A1A1A]/10 hover:border-[#B39A6B]/50"
                }`}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full text-left p-6 flex items-start justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-2 rounded-full mt-0.5 transition-colors ${
                        isOpen
                          ? "bg-[#B39A6B] text-white"
                          : "bg-[#F5F1E8] text-[#B39A6B]"
                      }`}
                    >
                      <HelpCircle className="w-5 h-5" />
                    </div>
                    <span className="font-serif text-lg text-[#151515] font-medium leading-snug pt-1">
                      {faq.question}
                    </span>
                  </div>
                  <div
                    className={`p-2 rounded-full transition-transform duration-300 flex-shrink-0 ${
                      isOpen
                        ? "rotate-180 bg-[#151515] text-[#B39A6B]"
                        : "bg-[#F5F1E8] text-[#151515]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 ml-14 text-sm text-[#555048] font-sans leading-relaxed border-t border-[#1A1A1A]/5">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
