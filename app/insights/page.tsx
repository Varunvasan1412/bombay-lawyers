import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import InsightsClient from "@/components/InsightsClient";
import { insights } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Legal Insights & Guides | Bombay Lawyers" },
  description:
    "Plain-English guides on visas, family law and more from the Bombay Lawyers team in Cranbourne.",
  alternates: {
    canonical: "/insights/",
  },
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Insights" }]}
        eyebrow="LEGAL COMMENTARY"
        title="Insights &"
        italicWord="Perspectives"
        description="Clear, analytical perspectives on Australian statutory shifts, high-profile judicial decisions, and risk management strategies for executives, individuals, and families."
      />

      <section className="py-20 lg:py-28 bg-[#F5F1E8] border-b border-[#1A1A1A]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <InsightsClient initialArticles={insights} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
