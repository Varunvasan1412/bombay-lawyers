import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PracticeAreaCard from "@/components/PracticeAreaCard";
import CTASection from "@/components/CTASection";
import WhyChooseUs from "@/components/WhyChooseUs";
import { practiceAreas } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Practice Areas | Bombay Lawyers, Cranbourne" },
  description:
    "Immigration, family, criminal, litigation and insolvency law. See how Bombay Lawyers can help and book a consultation.",
  alternates: {
    canonical: "/practice-areas/",
  },
};

export default function PracticeAreasPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Practice Areas" }]}
        eyebrow="OUR PRACTICE AREAS"
        title="Comprehensive disciplines."
        italicWord="Tailored advocacy."
        description="We provide authoritative counsel across five integrated legal domains, serving corporate entities, institutional stakeholders, and private individuals across Australian jurisdictions."
      />

      {/* Grid of all 8 Practice Area Cards */}
      <section className="py-24 bg-[#F5F1E8] border-b border-[#1A1A1A]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {practiceAreas.map((pa) => (
              <PracticeAreaCard key={pa.id} practiceArea={pa} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* CTA */}
      <CTASection />
    </>
  );
}
