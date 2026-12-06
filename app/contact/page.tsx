import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { officeLocations, siteConfig } from "@/lib/data";
import { Phone, Mail, Clock, MapPin, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: { absolute: "Contact Bombay Lawyers | Cranbourne VIC | +61 405 555 576" },
  description:
    "Suite 5/105A High St, Cranbourne VIC 3977. Call +61 405 555 576 or book a consultation in person, by phone or video.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Contact Us" }]}
        eyebrow="CONTACT"
        title="Let's talk about your"
        italicWord="legal matter."
        description="Whether navigating acute dispute resolution or planning long-term succession, our senior counsel provide direct, confidential, and pragmatic advice."
      />

      <section className="py-24 bg-[#FAF8F4] border-b border-[#1A1A1A]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column: Office Information (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
              <div>
                <div className="inline-flex items-center gap-3 mb-4">
                  <span className="w-6 h-[2px] bg-[#C99A3D]" />
                  <span
                    className="text-xs sm:text-sm uppercase tracking-[0.24em] text-[#C99A3D] font-bold"
                    style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
                  >
                    OUR CHAMBERS
                  </span>
                </div>

                <h2
                  className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E0A4D] tracking-tight leading-[1.12] mb-8"
                  style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
                >
                  Connect directly with our{" "}
                  <span className="italic font-bold text-[#C99A3D]">
                    legal team.
                  </span>
                </h2>

                {/* 3 City Offices */}
                <div className="space-y-8">
                  {officeLocations.map((loc, idx) => (
                    <div
                      key={idx}
                      className="p-6 bg-white border border-[#1A1A1A]/10 hover:border-[#B39A6B] transition-colors"
                    >
                      <div className="mb-3 border-b border-[#1A1A1A]/10 pb-2">
                        <h3 className="font-serif text-2xl text-[#151515] font-medium">
                          {loc.city} office
                        </h3>
                      </div>

                      <div className="space-y-2 text-xs font-sans text-[#555048]">
                        <div className="flex items-start gap-2.5">
                          <MapPin className="w-4 h-4 text-[#B39A6B] flex-shrink-0 mt-0.5" />
                          <span>{loc.address}</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <Phone className="w-4 h-4 text-[#B39A6B] flex-shrink-0" />
                          <a
                            href={`tel:${loc.phone.replace(/[^0-9+]/g, "")}`}
                            className="hover:text-[#151515] hover:underline"
                          >
                            {loc.phone}
                          </a>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <Mail className="w-4 h-4 text-[#B39A6B] flex-shrink-0" />
                          <a
                            href={`mailto:${loc.email}`}
                            className="hover:text-[#151515] hover:underline"
                          >
                            {loc.email}
                          </a>
                        </div>
                        <div className="flex items-center gap-2.5 text-[#77736B]">
                          <Clock className="w-4 h-4 text-[#B39A6B] flex-shrink-0" />
                          <span>{loc.hours}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Confidentiality & Emergency Box */}
              <div className="p-6 bg-[#151515] text-[#F5F1E8] border border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <ShieldCheck className="w-5 h-5 text-[#B39A6B]" />
                  <span className="font-serif text-lg font-light text-[#F5F1E8]">
                    Strict Confidentiality
                  </span>
                </div>
                <p className="text-xs text-neutral-300 font-sans leading-relaxed mb-4">
                  All communications directed to Bombay Lawyers are protected by legal professional privilege. For urgent after-hours arrest, search warrant, or emergency bail support, our senior practitioners are available 24/7.
                </p>
                <div className="text-xs text-[#B39A6B] font-mono tracking-wider font-semibold">
                  URGENT CALL: {siteConfig.phone}
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form (7 Cols) */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
