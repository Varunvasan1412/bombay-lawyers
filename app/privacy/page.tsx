import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Bombay Lawyers" },
  description: "Privacy policy and client data protection practices at Bombay Lawyers.",
  alternates: {
    canonical: "/privacy/",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Privacy Policy" }]}
        eyebrow="GOVERNANCE"
        title="Privacy"
        italicWord="Policy"
        description="Bombay Lawyers is committed to safeguarding the privacy and confidentiality of personal and sensitive information under the Australian Privacy Principles (APPs)."
      />

      <section className="py-20 bg-[#FAF8F4] border-b border-[#1A1A1A]/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 space-y-8 text-sm text-[#555048] font-sans leading-relaxed">
          <div>
            <h2 className="font-serif text-2xl text-[#151515] font-medium mb-3">
              1. Information Collection
            </h2>
            <p>
              We collect personal information necessary to conduct legal assessments, provide professional representation, and comply with strict statutory identification requirements under the Legal Profession Uniform Law.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#151515] font-medium mb-3">
              2. Legal Professional Privilege &amp; Confidentiality
            </h2>
            <p>
              All confidential communications between you and our solicitors made for the dominant purpose of obtaining legal advice or for use in existing or anticipated legal proceedings are protected by common law Legal Professional Privilege.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#151515] font-medium mb-3">
              3. Data Security &amp; Retention
            </h2>
            <p>
              We employ enterprise-grade cryptographic security, segregated Australian data hosting, and multi-factor authentication protocols to safeguard all file records, deeds, and case correspondence.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
