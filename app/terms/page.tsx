import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: { absolute: "Terms & Conditions | Bombay Lawyers" },
  description: "Terms and conditions of website use and legal retainer engagement.",
  alternates: {
    canonical: "/terms/",
  },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Terms & Conditions" }]}
        eyebrow="LEGAL NOTICES"
        title="Terms &amp;"
        italicWord="Conditions"
        description="Conditions governing access to this website and general guidance on our professional engagements."
      />

      <section className="py-20 bg-[#FAF8F4] border-b border-[#1A1A1A]/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 space-y-8 text-sm text-[#555048] font-sans leading-relaxed">
          <div>
            <h2 className="font-serif text-2xl text-[#151515] font-medium mb-3">
              1. Informational Purpose Only
            </h2>
            <p>
              The articles, guides, and commentary presented on this website are provided for general educational purposes only. They do not constitute formal legal advice and should not be relied upon as a substitute for detailed legal counsel addressing your specific facts.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#151515] font-medium mb-3">
              2. No Solicitor-Client Relationship
            </h2>
            <p>
              Submitting an enquiry via this website or communicating with our practice via email does not automatically create a solicitor-client relationship. Such a relationship only arises once we have conducted conflict checks, issued formal costs disclosure, and executed a written retainer agreement.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#151515] font-medium mb-3">
              3. Australian Jurisdiction
            </h2>
            <p>
              Bombay Lawyers practices law across the Commonwealth of Australia, with particular focus on the laws of New South Wales, Victoria, Queensland, and Commonwealth statutory regimes.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
