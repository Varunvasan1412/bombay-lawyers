import React from "react";
import type { Metadata } from "next";
import FAQPageContent from "@/components/FAQPageContent";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: { absolute: "Frequently Asked Questions | Bombay Lawyers" },
  description:
    "Find answers to common questions about our legal services across immigration law, family law, criminal law, litigation, and insolvency & restructuring.",
  alternates: {
    canonical: "/faq/",
  },
};

export default function FAQPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "FAQ" }]}
        eyebrow="LEGAL QUERIES"
        title="Frequently Asked"
        italicWord="Questions."
        description="Find clear, practical answers to common questions across all of our legal practice areas. For tailored advice specific to your situation, contact our team directly."
      />
      <FAQPageContent />
      <CTASection
        eyebrow="STILL HAVE QUESTIONS?"
        title="Speak With Bombay Lawyers Today"
        paragraph1="Every legal matter is unique. If you cannot find the answer you are looking for, our team is here to help."
        paragraph2="Book a consultation and receive practical legal advice tailored to your circumstances."
        buttonText="Book a Consultation Today"
        buttonHref="/contact"
      />
    </>
  );
}
