"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  HelpCircle,
  Globe,
  Users,
  Scale,
  Gavel,
  Building2,
  UserCheck,
  Search,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  practiceHref: string;
  faqs: FAQItem[];
}

const faqCategories: FAQCategory[] = [
  {
    id: "general",
    label: "General Legal Services",
    icon: HelpCircle,
    color: "#B39A6B",
    practiceHref: "/contact",
    faqs: [
      {
        question: "What areas of law does Bombay Lawyers practice in?",
        answer:
          "Bombay Lawyers provides legal services across a range of practice areas, including Immigration Law, Family Law, Criminal Law, Litigation & Dispute Resolution, and Insolvency & Restructuring.",
      },
      {
        question: "Do I need an appointment before speaking with a lawyer?",
        answer:
          "Yes. We recommend booking a consultation so we can understand your circumstances and provide advice tailored to your matter.",
      },
      {
        question: "Do you offer consultations online?",
        answer:
          "Yes. We offer consultations in person, via telephone and through video conferencing, allowing us to assist clients across Australia and internationally.",
      },
      {
        question: "How much does a consultation cost?",
        answer:
          "Consultation fees vary depending on the nature and complexity of the matter. Our team will provide information regarding consultation costs when arranging your appointment.",
      },
      {
        question: "Do you assist clients outside Australia?",
        answer:
          "Yes. We regularly assist individuals, families and businesses located both within Australia and overseas and provide them the accurate information about Australian Laws and policies.",
      },
    ],
  },
  {
    id: "immigration",
    label: "Immigration Law",
    icon: Globe,
    color: "#4E7CC9",
    practiceHref: "/practice-areas/immigration-law",
    faqs: [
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
    ],
  },
  {
    id: "family",
    label: "Family Law",
    icon: Users,
    color: "#C96B6B",
    practiceHref: "/practice-areas/family-law",
    faqs: [
      {
        question: "Do I need to be separated before applying for divorce?",
        answer:
          "Generally, Australian law requires parties to be separated for at least 12 months before applying for divorce.",
      },
      {
        question: "How are parenting arrangements decided?",
        answer:
          "The primary consideration in parenting matters is the best interests of the child.",
      },
      {
        question: "Do I have to go to Court for a family law matter?",
        answer:
          "Not always. Many family law disputes can be resolved through negotiation, mediation or family dispute resolution.",
      },
      {
        question: "How is property divided after separation?",
        answer:
          "Property settlements are determined by considering various factors, including financial and non-financial contributions and future needs.",
      },
      {
        question: "Can grandparents apply to spend time with their grandchildren?",
        answer:
          "In certain circumstances, grandparents may apply for parenting orders relating to children.",
      },
    ],
  },
  {
    id: "criminal",
    label: "Criminal Law",
    icon: Scale,
    color: "#4E9C7A",
    practiceHref: "/practice-areas/criminal-law",
    faqs: [
      {
        question: "Should I speak to a lawyer before attending a police interview?",
        answer:
          "Yes. Legal advice should be obtained before attending any police interview whenever possible.",
      },
      {
        question: "What should I do if I have been charged with a criminal offence?",
        answer:
          "Seek legal advice immediately and avoid discussing your matter until you have received professional guidance.",
      },
      {
        question: "Can criminal charges be withdrawn?",
        answer:
          "In some cases, charges may be withdrawn, reduced or resolved through negotiations depending on the circumstances.",
      },
      {
        question: "Will I receive a criminal record?",
        answer:
          "This depends on the nature of the offence, the circumstances and the outcome of Court proceedings.",
      },
      {
        question: "Can you assist with Intervention Orders?",
        answer:
          "Yes. We assist both applicants and respondents in Family Violence Intervention Orders and Personal Safety Intervention Orders.",
      },
    ],
  },
  {
    id: "litigation",
    label: "Litigation & Disputes",
    icon: Gavel,
    color: "#9B6EC9",
    practiceHref: "/practice-areas/litigation-dispute-resolution",
    faqs: [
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
          "Mediation is a structured process where an independent mediator assists parties in reaching a mutually acceptable resolution.",
      },
      {
        question: "Can you help recover unpaid debts?",
        answer:
          "Yes. We assist businesses and individuals with debt recovery, enforcement proceedings and commercial dispute resolution.",
      },
      {
        question: "How long does litigation take?",
        answer:
          "The timeframe varies depending on the complexity of the dispute and the willingness of parties to negotiate.",
      },
    ],
  },
  {
    id: "insolvency",
    label: "Insolvency & Restructuring",
    icon: Building2,
    color: "#C99A3D",
    practiceHref: "/practice-areas/insolvency-liquidation",
    faqs: [
      {
        question: "What is insolvency?",
        answer:
          "A business is generally considered insolvent when it is unable to pay its debts as and when they become due.",
      },
      {
        question:
          "What should I do if my business is experiencing financial difficulties?",
        answer:
          "Seek legal advice as early as possible. Early intervention often creates more opportunities for restructuring and recovery.",
      },
      {
        question: "What are a director's responsibilities during insolvency?",
        answer:
          "Directors have legal obligations and must take steps to avoid insolvent trading and other potential breaches.",
      },
      {
        question: "What is voluntary administration?",
        answer:
          "Voluntary administration is a formal process that may allow a business to restructure or maximise returns to creditors.",
      },
      {
        question: "Can a business recover from financial distress?",
        answer:
          "In many cases, early legal and financial advice can help identify restructuring and recovery opportunities.",
      },
    ],
  },
  {
    id: "working-with-us",
    label: "Working With Bombay Lawyers",
    icon: UserCheck,
    color: "#2563EB",
    practiceHref: "/about",
    faqs: [
      {
        question: "Why choose Bombay Lawyers?",
        answer:
          "We combine legal expertise with a personalised, client-focused approach. Our goal is to provide practical advice, clear communication and solutions tailored to your circumstances.",
      },
      {
        question: "Will I work directly with a lawyer?",
        answer:
          "Yes. We believe in building strong client relationships and providing direct access to experienced legal professionals.",
      },
      {
        question: "How do I get started?",
        answer:
          "Simply contact our team to arrange a consultation. We will discuss your circumstances, explain your options and help determine the best path forward.",
      },
      {
        question: "What information should I bring to my consultation?",
        answer:
          "Any documents relevant to your matter, including correspondence, agreements, Court documents, contracts or identification documents where applicable.",
      },
      {
        question: "How quickly can I speak to someone?",
        answer:
          "We aim to respond promptly to all enquiries and schedule consultations as quickly as possible.",
      },
    ],
  },
];

export default function FAQPageContent() {
  const [activeCategory, setActiveCategory] = useState<string>("general");
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");

  const currentCategory = faqCategories.find((c) => c.id === activeCategory)!;

  const filteredFaqs = searchQuery.trim()
    ? faqCategories
        .flatMap((cat) =>
          cat.faqs
            .filter(
              (faq) =>
                faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((faq) => ({ ...faq, category: cat.label }))
        )
    : null;

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const handleCategoryChange = (id: string) => {
    setActiveCategory(id);
    setOpenIndex(0);
    setSearchQuery("");
  };

  return (
    <>
      {/* Search Bar Section */}
      <section className="bg-[#1E0A4D] py-8 sm:py-10 border-b border-[#C99A3D]/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C99A3D]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search all frequently asked questions..."
              className="w-full pl-12 pr-5 py-4 bg-white/10 border border-[#C99A3D]/40 rounded-xl text-white placeholder:text-white/40 font-sans text-sm focus:outline-none focus:border-[#C99A3D] focus:bg-white/15 transition-all"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            />
          </div>
        </div>
      </section>

      {/* Main FAQ Section */}
      <section className="py-16 sm:py-24 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">

          {/* Search Results Mode */}
          {searchQuery.trim() && filteredFaqs ? (
            <div>
              <div className="mb-8">
                <p
                  className="text-sm text-[#555048] font-sans"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {filteredFaqs.length} result{filteredFaqs.length !== 1 ? "s" : ""} for{" "}
                  <span className="font-semibold text-[#1E0A4D]">&ldquo;{searchQuery}&rdquo;</span>
                </p>
              </div>
              <div className="space-y-4">
                {filteredFaqs.length === 0 ? (
                  <div className="text-center py-16">
                    <MessageCircle className="w-10 h-10 text-[#B39A6B] mx-auto mb-4" />
                    <p
                      className="text-[#555048] font-sans text-sm"
                      style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                    >
                      No results found. Try a different search term or{" "}
                      <Link href="/contact" className="text-[#1E0A4D] underline">
                        contact our team
                      </Link>{" "}
                      directly.
                    </p>
                  </div>
                ) : (
                  filteredFaqs.map((faq, idx) => (
                    <FAQAccordionItem
                      key={idx}
                      faq={faq}
                      index={idx}
                      isOpen={openIndex === idx}
                      onToggle={toggleFaq}
                      badge={faq.category}
                    />
                  ))
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

              {/* LEFT — Category Sidebar */}
              <aside className="lg:col-span-3">
                <div className="sticky top-28">
                  <p
                    className="text-[10px] uppercase tracking-[0.22em] text-[#77736B] font-bold mb-4 font-sans"
                    style={{ fontFamily: "var(--font-cinzel), serif" }}
                  >
                    Browse By Topic
                  </p>
                  <nav className="space-y-1.5">
                    {faqCategories.map((cat) => {
                      const IconComp = cat.icon;
                      const isActive = cat.id === activeCategory;
                      return (
                        <button
                          key={cat.id}
                          onClick={() => handleCategoryChange(cat.id)}
                          className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                            isActive
                              ? "bg-[#1E0A4D] text-white shadow-lg"
                              : "bg-white border border-[#1A1A1A]/10 text-[#1A1A1A] hover:border-[#B39A6B] hover:bg-[#B39A6B]/5"
                          }`}
                        >
                          <div
                            className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                              isActive ? "bg-[#C99A3D]/20" : "bg-[#1E0A4D]/5"
                            }`}
                          >
                            <IconComp
                              className={`w-3.5 h-3.5 ${
                                isActive ? "text-[#E6B955]" : "text-[#1E0A4D]"
                              }`}
                            />
                          </div>
                          <span
                            className={`text-sm font-semibold leading-tight ${
                              isActive ? "text-white" : "text-[#1A1A1A]"
                            }`}
                            style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "15px" }}
                          >
                            {cat.label}
                          </span>
                          {isActive && (
                            <ArrowRight className="w-3.5 h-3.5 text-[#E6B955] ml-auto flex-shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </nav>

                  {/* Sidebar Contact Prompt */}
                  <div className="mt-6 p-5 bg-[#1E0A4D] rounded-xl border border-[#C99A3D]/30 text-white">
                    <p
                      className="font-serif text-base font-semibold mb-2 leading-snug"
                      style={{ fontFamily: "var(--font-cormorant), serif" }}
                    >
                      Can&apos;t find your answer?
                    </p>
                    <p
                      className="text-xs text-white/70 font-sans mb-4 leading-relaxed"
                      style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                    >
                      Speak directly with one of our lawyers for advice tailored to your circumstances.
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E6B955] hover:text-[#C99A3D] transition-colors"
                      style={{ fontFamily: "var(--font-cinzel), serif" }}
                    >
                      <span>Contact Us</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </aside>

              {/* RIGHT — FAQ List */}
              <div className="lg:col-span-9">
                {/* Category Header */}
                <div className="mb-8 pb-6 border-b border-[#1A1A1A]/10">
                  <SectionHeading
                    eyebrow={currentCategory.label.toUpperCase() + " FAQS"}
                    title="Frequently Asked"
                    italicWord="Questions"
                    subtitle={`Common questions about our ${currentCategory.label.toLowerCase()} services. For specific advice on your matter, please contact our team.`}
                    className="mb-0"
                  />
                  <Link
                    href={currentCategory.practiceHref}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E0A4D] hover:text-[#C99A3D] transition-colors border-b border-[#1E0A4D]/30 hover:border-[#C99A3D] pb-0.5"
                    style={{ fontFamily: "var(--font-cinzel), serif" }}
                  >
                    <span>View {currentCategory.label} Practice Area</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Accordion Items */}
                <div className="space-y-3">
                  {currentCategory.faqs.map((faq, idx) => (
                    <FAQAccordionItem
                      key={idx}
                      faq={faq}
                      index={idx}
                      isOpen={openIndex === idx}
                      onToggle={toggleFaq}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

/* ── Reusable Accordion Item ── */
function FAQAccordionItem({
  faq,
  index,
  isOpen,
  onToggle,
  badge,
}: {
  faq: { question: string; answer: string };
  index: number;
  isOpen: boolean;
  onToggle: (i: number) => void;
  badge?: string;
}) {
  return (
    <div
      className={`bg-white border rounded-xl overflow-hidden transition-all duration-300 ${
        isOpen
          ? "border-[#B39A6B] ring-1 ring-[#B39A6B]/30 shadow-md"
          : "border-[#1A1A1A]/10 hover:border-[#B39A6B]/50 shadow-sm"
      }`}
    >
      <button
        type="button"
        onClick={() => onToggle(index)}
        aria-expanded={isOpen}
        className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 focus:outline-none cursor-pointer select-none"
      >
        <div className="flex items-start gap-3.5 flex-1 pr-2">
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
              isOpen ? "bg-[#1E0A4D] text-[#E6B955]" : "bg-[#B39A6B]/10 text-[#8F7649]"
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5 stroke-[2]" />
          </div>
          <div className="flex-1">
            {badge && (
              <span
                className="inline-block text-[9px] uppercase tracking-[0.18em] text-[#8F7649] font-bold mb-1 font-sans"
                style={{ fontFamily: "var(--font-cinzel), serif" }}
              >
                {badge}
              </span>
            )}
            <span
              className="font-serif text-base sm:text-lg font-semibold text-[#151515] leading-snug block"
              style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 600 }}
            >
              {faq.question}
            </span>
          </div>
        </div>

        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-transform duration-300 ${
            isOpen ? "rotate-180 bg-[#1E0A4D] text-[#E6B955]" : "bg-[#FAF8F4] text-[#77736B]"
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </div>
      </button>

      {isOpen && (
        <div className="px-5 pb-6 pt-0 sm:px-6 border-t border-[#1A1A1A]/5">
          <div className="flex items-start gap-3 pt-4">
            <div className="w-1.5 h-1.5 rounded-full bg-[#B39A6B] mt-2 flex-shrink-0" />
            <p
              className="text-sm text-[#555048] font-sans leading-relaxed"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              {faq.answer}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
