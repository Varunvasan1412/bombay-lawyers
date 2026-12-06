import React from "react";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import PracticeAreas from "@/components/PracticeAreas";
// import ImageTextSection from "@/components/ImageTextSection";
import AboutSection from "@/components/AboutSection";
// import Statistics from "@/components/Statistics";
import ApproachSection from "@/components/ApproachSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import TestimonialSlider from "@/components/TestimonialSlider";
import CTASection from "@/components/CTASection";
import InsightCard from "@/components/InsightCard";
import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { insights } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Bombay Lawyers | Boutique Law Firm, Cranbourne & Australia-wide" },
  description:
    "Immigration, family, criminal, litigation and insolvency lawyers in Cranbourne, helping clients Australia-wide. Book a consultation today.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Services Section (Middle Logo surrounded by 5 Content Cards) */}
      <PracticeAreas />

      {/* 3. Featured Practice Area Image Section (Editorial Split) */}
      {/* <ImageTextSection /> */}

      {/* 4. About Section (Premium Dark) */}
      <AboutSection />

      {/* 5. Minimal Statistics Section */}
      {/* <Statistics /> */}

      {/* 6. Our Approach Section */}
      <ApproachSection />

      {/* 5. Why Choose Us Section */}
      <WhyChooseUs />

      {/* 8. Latest Insights Section */}
      <section className="py-24 lg:py-32 bg-[#F5F1E8] border-b border-[#1A1A1A]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <SectionHeading
              eyebrow="LEGAL COMMENTARY"
              title="Insights &"
              italicWord="Perspectives"
              subtitle="Analytical commentary on statutory developments, court decisions, and strategic risk management in Australia."
            />

            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.16em] text-[#151515] hover:text-[#B39A6B] font-semibold border-b border-[#151515] hover:border-[#B39A6B] pb-1 transition-colors self-start md:self-end"
            >
              <span>View All Insights</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {insights.slice(0, 3).map((art) => (
              <InsightCard key={art.id} article={art} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Testimonial Slider Section */}
      <TestimonialSlider />

      {/* 10. Consultation CTA Section */}
      <CTASection />
    </>
  );
}
