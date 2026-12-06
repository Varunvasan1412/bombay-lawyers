import React from "react";
import SectionHeading from "./SectionHeading";
import { HeartHandshake, Layers, ShieldCheck, UserCheck } from "lucide-react";

interface OurPhilosophySectionProps {
  className?: string;
}

export default function OurPhilosophySection({ className = "" }: OurPhilosophySectionProps) {
  const commitments = [
    {
      title: "Accessible",
      description: "Clear advice without unnecessary complexity.",
      icon: Layers,
    },
    {
      title: "Practical",
      description: "Solutions focused on real-world outcomes.",
      icon: HeartHandshake,
    },
    {
      title: "Personal",
      description: "Advice tailored to your circumstances and goals.",
      icon: UserCheck,
    },
    {
      title: "Trusted",
      description: "Relationships built on honesty, integrity and professionalism.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className={`py-12 sm:py-16 lg:py-24 bg-[#1E0A4D] text-white relative overflow-hidden border-b border-[#C99A3D]/20 ${className}`}>
      {/* Subtle Background Radial Gold Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,154,61,0.12)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full border border-[#C99A3D]/10 pointer-events-none hidden sm:block" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full border border-[#C99A3D]/10 pointer-events-none hidden sm:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="OUR PHILOSOPHY"
          title="Legal Advice Built on"
          italicWord="Relationships"
          theme="dark"
          className="mb-8 sm:mb-12"
        />

        {/* Top Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-16 items-start mb-10 sm:mb-16">
          <div className="lg:col-span-6">
            <p 
              className="text-base sm:text-lg lg:text-xl text-[#E6B955] font-serif font-semibold leading-relaxed mb-4 sm:mb-6"
              style={{ fontFamily: 'var(--font-cormorant), serif' }}
            >
              At Bombay Lawyers, we believe that strong legal outcomes begin with strong relationships.
            </p>
            <p 
              className="text-sm sm:text-base text-neutral-300 font-sans font-medium leading-relaxed"
              style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
            >
              Many people seek legal advice during some of the most important moments in their lives. Whether it involves family, business, migration, property, employment or future planning, legal matters often carry significant personal and financial implications.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center border-l-2 border-[#C99A3D]/40 pl-4 sm:pl-8 py-1 sm:py-2">
            <p 
              className="text-sm sm:text-base text-neutral-200 font-sans font-medium leading-relaxed"
              style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
            >
              Our role extends beyond simply providing legal answers. We take the time to understand what matters most to our clients, explain complex legal issues clearly and develop practical strategies that help them move forward with confidence.
            </p>
          </div>
        </div>

        {/* Commitment Pillar Banner / Grid Header */}
        <div className="pt-6 sm:pt-8 border-t border-white/10">
          <span 
            className="text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[#E6B955] font-bold block mb-6 sm:mb-8 text-center"
            style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
          >
            WE ARE COMMITTED TO PROVIDING LEGAL SERVICES THAT ARE
          </span>

          {/* 4 Pillars Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {commitments.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={idx}
                  className="group bg-white border border-[#C99A3D]/40 hover:border-[#E6B955] p-5 sm:p-8 rounded-xl transition-all duration-300 shadow-xl flex flex-col justify-between hover:-translate-y-1"
                >
                  <div>
                    <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-lg bg-[#1E0A4D] border border-[#C99A3D]/40 flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-[#4E1F88] transition-colors">
                      <IconComponent className="w-5 sm:w-6 h-5 sm:h-6 text-[#E6B955]" />
                    </div>

                    <h3 
                      className="font-serif text-xl sm:text-2xl text-[#1E0A4D] font-bold mb-2 sm:mb-3 tracking-tight group-hover:text-[#4E1F88] transition-colors"
                      style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
                    >
                      {item.title}
                    </h3>

                    <p 
                      className="text-xs sm:text-sm text-[#555048] font-sans font-medium leading-relaxed"
                      style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div className="w-8 h-[2px] bg-[#C99A3D] group-hover:bg-[#E6B955] transition-colors mt-4 sm:mt-6" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
