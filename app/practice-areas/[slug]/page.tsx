import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { practiceAreas, PracticeArea } from "@/lib/data";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import PracticeAreaCard from "@/components/PracticeAreaCard";
import SectionHeading from "@/components/SectionHeading";
import ImmigrationHeroSection from "@/components/ImmigrationHeroSection";
import TrustedImmigrationLawyersSection from "@/components/TrustedImmigrationLawyersSection";
import WhyChooseImmigrationLawyersSection from "@/components/WhyChooseImmigrationLawyersSection";
import OurImmigrationServicesSection from "@/components/OurImmigrationServicesSection";
import ImmigrationFAQSection from "@/components/ImmigrationFAQSection";
import FamilyLawIntroSection from "@/components/FamilyLawIntroSection";
import TrustedFamilyLawyersSection from "@/components/TrustedFamilyLawyersSection";
import WhyChooseFamilyLawyersSection from "@/components/WhyChooseFamilyLawyersSection";
import OurFamilyServicesSection from "@/components/OurFamilyServicesSection";
import FamilyLawMattersSection from "@/components/FamilyLawMattersSection";
import FamilyLawProcessSection from "@/components/FamilyLawProcessSection";
import FamilyLawChallengesSection from "@/components/FamilyLawChallengesSection";
import WhoWeHelpFamilySection from "@/components/WhoWeHelpFamilySection";
import FamilyLawTestimonialsSection from "@/components/FamilyLawTestimonialsSection";
import FamilyLawFAQSection from "@/components/FamilyLawFAQSection";
import CriminalLawIntroSection from "@/components/CriminalLawIntroSection";
import TrustedCriminalLawyersSection from "@/components/TrustedCriminalLawyersSection";
import WhyChooseCriminalLawyersSection from "@/components/WhyChooseCriminalLawyersSection";
import OurCriminalServicesSection from "@/components/OurCriminalServicesSection";
import CriminalInterventionOrdersSection from "@/components/CriminalInterventionOrdersSection";
import CriminalMattersSection from "@/components/CriminalMattersSection";
import CriminalLawProcessSection from "@/components/CriminalLawProcessSection";
import WhoWeHelpCriminalSection from "@/components/WhoWeHelpCriminalSection";
import CriminalLawTestimonialsSection from "@/components/CriminalLawTestimonialsSection";
import CriminalLawFAQSection from "@/components/CriminalLawFAQSection";
import LitigationIntroSection from "@/components/LitigationIntroSection";
import TrustedLitigationLawyersSection from "@/components/TrustedLitigationLawyersSection";
import WhyChooseLitigationLawyersSection from "@/components/WhyChooseLitigationLawyersSection";
import OurLitigationServicesSection from "@/components/OurLitigationServicesSection";
import LitigationADRSection from "@/components/LitigationADRSection";
import LitigationCourtRepresentationSection from "@/components/LitigationCourtRepresentationSection";
import LitigationDisputesSection from "@/components/LitigationDisputesSection";
import LitigationProcessSection from "@/components/LitigationProcessSection";
import WhoWeHelpLitigationSection from "@/components/WhoWeHelpLitigationSection";
import LitigationTestimonialsSection from "@/components/LitigationTestimonialsSection";
import LitigationFAQSection from "@/components/LitigationFAQSection";
import InsolvencyIntroSection from "@/components/InsolvencyIntroSection";
import WhyChooseInsolvencyLawyersSection from "@/components/WhyChooseInsolvencyLawyersSection";
import InsolvencySupportingBusinessesSection from "@/components/InsolvencySupportingBusinessesSection";
import InsolvencyProcessSection from "@/components/InsolvencyProcessSection";
import OurInsolvencyServicesSection from "@/components/OurInsolvencyServicesSection";
import WhoWeHelpInsolvencySection from "@/components/WhoWeHelpInsolvencySection";
import InsolvencyFinancialChallengesSection from "@/components/InsolvencyFinancialChallengesSection";
import InsolvencyFAQSection from "@/components/InsolvencyFAQSection";
import { CheckCircle2, ArrowRight, HelpCircle } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, practiceAreaServiceSchema } from "@/lib/schema";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return practiceAreas.map((pa) => ({
    slug: pa.slug,
  }));
}

// Titles and meta descriptions from the SEO roadmap (Content Briefs tab, task 25).
const practiceAreaMeta: Record<string, { title: string; description: string }> = {
  "immigration-law": {
    title: "Migration Lawyer Melbourne | Bombay Lawyers",
    description:
      "Visa refusals, cancellations, ministerial intervention, employer and parent visas. Help from Cranbourne and Australia-wide. Call today.",
  },
  "family-law": {
    title: "Family Lawyer Melbourne | Bombay Lawyers, Cranbourne",
    description:
      "Divorce, property settlement, parenting arrangements and intervention orders. Clear advice from our Cranbourne office. Book now.",
  },
  "criminal-law": {
    title: "Criminal Lawyer Melbourne | Bombay Lawyers, Cranbourne",
    description:
      "Charged with an offence? Get clear advice and representation from our Cranbourne office. Call Bombay Lawyers today.",
  },
  "litigation-dispute-resolution": {
    title: "Litigation & Dispute Resolution Lawyers | Bombay Lawyers",
    description:
      "Contract, debt, property and business disputes resolved through negotiation, mediation or court. Talk to a lawyer today.",
  },
  "insolvency-liquidation": {
    title: "Insolvency & Liquidation Lawyers | Bombay Lawyers",
    description:
      "Statutory demands, director penalty notices, liquidation and restructuring advice for businesses. Book a consultation.",
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = practiceAreas.find((pa) => pa.slug === slug);
  if (!area) return { title: "Practice Area Not Found" };

  const seo = practiceAreaMeta[area.slug];
  const title = seo?.title ?? `${area.title} | Bombay Lawyers`;
  const description = seo?.description ?? area.shortDescription;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `/practice-areas/${area.slug}/`,
    },
    openGraph: {
      title,
      description,
      images: [{ url: area.image }],
    },
  };
}

export default async function PracticeAreaDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const area = practiceAreas.find((pa) => pa.slug === slug);

  if (!area) {
    notFound();
  }

  // Find related practice areas
  const relatedAreas = practiceAreas.filter((pa) =>
    area.relatedSlugs.includes(pa.slug)
  );

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Practice Areas", path: "/practice-areas/" },
            { name: area.title, path: `/practice-areas/${area.slug}/` },
          ]),
          practiceAreaServiceSchema(area),
        ]}
      />
      {/* 1. Breadcrumb & Page Hero */}
      <PageHero
        breadcrumbs={[
          { label: "Practice Areas", href: "/practice-areas" },
          { label: area.title },
        ]}
        title={area.title}
        description={area.tagline}
      />

      {/* Dedicated Section for Insolvency & Liquidation */}
      {(slug === "insolvency" || slug === "insolvency-liquidation") && (
        <>
          <InsolvencyIntroSection />
          <WhyChooseInsolvencyLawyersSection />
          <OurInsolvencyServicesSection />
          <InsolvencySupportingBusinessesSection />
          <InsolvencyProcessSection />
          <InsolvencyFinancialChallengesSection />
          <WhoWeHelpInsolvencySection />
          <InsolvencyFAQSection />
        </>
      )}

      {/* Dedicated Section for Litigation & Dispute Resolution */}
      {(slug === "litigation" || slug === "litigation-dispute-resolution") && (
        <>
          <LitigationIntroSection />
          <TrustedLitigationLawyersSection />
          <WhyChooseLitigationLawyersSection />
          <OurLitigationServicesSection />
          <LitigationADRSection />
          <LitigationCourtRepresentationSection />
          <LitigationDisputesSection />
          <LitigationProcessSection />
          <WhoWeHelpLitigationSection />
          <LitigationTestimonialsSection />
          <LitigationFAQSection />
        </>
      )}

      {/* Dedicated Section for Criminal Law */}
      {slug === "criminal-law" && (
        <>
          <CriminalLawIntroSection />
          <TrustedCriminalLawyersSection />
          <WhyChooseCriminalLawyersSection />
          <OurCriminalServicesSection />
          <CriminalInterventionOrdersSection />
          <CriminalMattersSection />
          <CriminalLawProcessSection />
          <WhoWeHelpCriminalSection />
          <CriminalLawTestimonialsSection />
          <CriminalLawFAQSection />
        </>
      )}

      {/* Dedicated Section for Family Law */}
      {slug === "family-law" && (
        <>
          <FamilyLawIntroSection />
          <TrustedFamilyLawyersSection />
          <WhyChooseFamilyLawyersSection />
          <OurFamilyServicesSection />
          <FamilyLawMattersSection />
          <FamilyLawProcessSection />
          <FamilyLawChallengesSection />
          <WhoWeHelpFamilySection />
          <FamilyLawTestimonialsSection />
          <FamilyLawFAQSection />
        </>
      )}

      {/* Dedicated Immigration Journey Section for Immigration Law */}
      {slug === "immigration-law" && (
        <>
          <ImmigrationHeroSection />
          <TrustedImmigrationLawyersSection />
          <WhyChooseImmigrationLawyersSection />
          <OurImmigrationServicesSection />
          {/* <ImmigrationFAQSection /> */}
        </>
      )}

      {/* 2. Hero Image & Overview Split Section (Excluded for Custom Practice Pages) */}
      {slug !== "immigration-law" && slug !== "family-law" && slug !== "criminal-law" && slug !== "litigation" && slug !== "litigation-dispute-resolution" && slug !== "insolvency" && slug !== "insolvency-liquidation" && (
        <section className="py-20 lg:py-28 bg-[#FAF8F4] border-b border-[#1A1A1A]/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Visual Hero Image */}
              <div className="lg:col-span-6 relative">
                <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden shadow-2xl bg-[#151515]">
                  <Image
                    src={area.image}
                    alt={area.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-6 left-6 right-6 p-4 bg-[#151515]/90 border border-white/10 text-white backdrop-blur-xs flex items-center justify-between">
                    <span className="font-serif text-sm italic text-[#B39A6B]">
                      Specialized Practice Group
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-neutral-400 font-sans">
                      National Coverage
                    </span>
                  </div>
                </div>
              </div>

              {/* Overview Content */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="inline-flex items-center gap-3 mb-4">
                  <span className="w-6 h-[1px] bg-[#B39A6B]" />
                  <span className="text-[11px] uppercase tracking-[0.25em] text-[#77736B] font-sans font-semibold">
                    OVERVIEW
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl text-[#151515] font-light leading-snug mb-6">
                  Comprehensive representation tailored to{" "}
                  <span className="italic font-normal text-[#B39A6B]">
                    your matter.
                  </span>
                </h2>

                <p className="text-base text-[#555048] font-sans leading-relaxed mb-8">
                  {area.fullDescription}
                </p>

                <div className="p-6 bg-white border border-[#1A1A1A]/10 text-xs text-[#555048] font-sans space-y-2">
                  <span className="font-serif text-sm font-semibold text-[#151515] block mb-1">
                    Why Strategic Counsel Matters in {area.title}
                  </span>
                  <p className="leading-relaxed">
                    Australian procedural requirements adhere to strict timeframes and evidentiary thresholds. Engaging counsel early shields you against compounding risks and ensures you negotiate from strength.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}


      {/* 4. Frequently Asked Questions */}
      {slug !== "immigration-law" && slug !== "family-law" && slug !== "criminal-law" && slug !== "litigation" && slug !== "litigation-dispute-resolution" && slug !== "insolvency" && slug !== "insolvency-liquidation" && (
        <section className="py-24 bg-[#FAF8F4] border-b border-[#1A1A1A]/10">
          <div className="max-w-4xl mx-auto px-6 lg:px-12">
            <SectionHeading
              eyebrow="PRACTICE FAQS"
              title="Frequently Asked"
              italicWord="Questions"
              subtitle="Common inquiries regarding procedures, statutory timelines, and strategic options."
              align="center"
              className="mb-14"
            />

            <div className="space-y-4">
              {area.faqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group bg-white border border-[#1A1A1A]/10 hover:border-[#B39A6B] transition-colors p-6 [&_summary::-webkit-details-marker]:hidden cursor-pointer"
                >
                  <summary className="flex items-center justify-between text-base font-serif font-medium text-[#151515] focus:outline-none">
                    <div className="flex items-center gap-3 pr-4">
                      <HelpCircle className="w-4 h-4 text-[#B39A6B] flex-shrink-0" />
                      <span>{faq.question}</span>
                    </div>
                    <span className="text-[#B39A6B] text-xl font-light group-open:rotate-45 transition-transform duration-200">
                      +
                    </span>
                  </summary>
                  <div className="mt-4 pt-4 border-t border-[#1A1A1A]/10 text-xs sm:text-sm text-[#555048] font-sans leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Related Practice Areas (ADJACENT DISCIPLINES - Excluded for Custom Practice Pages) */}
      {slug !== "immigration-law" && slug !== "family-law" && slug !== "criminal-law" && slug !== "litigation" && slug !== "litigation-dispute-resolution" && slug !== "insolvency" && slug !== "insolvency-liquidation" && relatedAreas.length > 0 && (
        <section className="py-24 bg-[#F5F1E8] border-b border-[#1A1A1A]/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <SectionHeading
                eyebrow="ADJACENT DISCIPLINES"
                title="Related Practice"
                italicWord="Areas"
                subtitle="Matters frequently intersect with complementary areas of law."
              />
              <Link
                href="/practice-areas"
                className="inline-flex items-center gap-1.5 text-xs font-sans uppercase tracking-[0.16em] text-[#151515] hover:text-[#B39A6B] font-semibold border-b border-[#151515] hover:border-[#B39A6B] pb-1 transition-colors self-start sm:self-end"
              >
                <span>All Disciplines</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedAreas.map((rel) => (
                <PracticeAreaCard key={rel.id} practiceArea={rel} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. CTA Section */}
      {slug === "family-law" ? (
        <CTASection
          eyebrow="FAMILY LAW CONSULTATION"
          title="Speak With a Family Lawyer Today"
          paragraph1="Whether you are facing separation, navigating parenting arrangements, resolving financial matters or seeking advice regarding your legal rights, Bombay Lawyers provides practical family law solutions tailored to your circumstances."
          paragraph2="Our team is committed to helping individuals and families move forward with confidence, clarity and peace of mind."
          buttonText="Book a Consultation Today"
          buttonHref="/contact"
        />
      ) : slug === "criminal-law" ? (
        <CTASection
          eyebrow="CRIMINAL LAW DEFENCE"
          title="Speak With a Criminal Lawyer Today"
          paragraph1="If you have been charged with a criminal offence, requested to attend a police interview, served with an Intervention Order or require urgent legal advice, Bombay Lawyers can help."
          paragraph2="Our team provides practical legal guidance, strong representation and strategic defence solutions tailored to your circumstances."
          buttonText="Book a Consultation Today"
          buttonHref="/contact"
        />
      ) : (slug === "litigation" || slug === "litigation-dispute-resolution") ? (
        <CTASection
          eyebrow="LITIGATION & DISPUTE CONSULTATION"
          title="Speak With a Litigation & Dispute Resolution Lawyer Today"
          paragraph1="Whether you are facing a commercial dispute, contractual disagreement, debt recovery matter or civil litigation proceeding, Bombay Lawyers provides strategic advice and strong representation tailored to your circumstances."
          paragraph2="Our team is committed to helping individuals and businesses resolve disputes efficiently while protecting their legal and commercial interests."
          buttonText="Book a Consultation Today"
          buttonHref="/contact"
        />
      ) : (slug === "insolvency" || slug === "insolvency-liquidation") ? (
        <CTASection
          eyebrow="INSOLVENCY & RESTRUCTURING CONSULTATION"
          title="Speak With an Insolvency & Restructuring Lawyer Today"
          paragraph1="Whether you are a business owner, company director, creditor or individual facing financial challenges, Bombay Lawyers provides practical insolvency and restructuring solutions tailored to your circumstances."
          paragraph2="Our team is committed to helping clients navigate financial uncertainty, manage risk and identify opportunities for recovery and long-term stability."
          buttonText="Book a Consultation Today"
          buttonHref="/contact"
        />
      ) : (
        <CTASection />
      )}
    </>
  );
}

