import React from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { 
  Scale, 
  Users, 
  Baby, 
  Landmark, 
  Coins, 
  FileText, 
  ShieldAlert, 
  HeartHandshake,
  LucideIcon
} from "lucide-react";

interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

interface OurFamilyServicesSectionProps {
  className?: string;
}

export default function OurFamilyServicesSection({
  className = "",
}: OurFamilyServicesSectionProps) {
  const services: ServiceItem[] = [
    {
      title: "Divorce & Separation",
      description:
        "Guidance through the legal process of separation and divorce, helping clients understand their rights, obligations and future options.",
      icon: Scale,
    },
    {
      title: "Parenting Arrangements",
      description:
        "Assisting parents in reaching agreements regarding the care, welfare and development of their children.",
      icon: Users,
    },
    {
      title: "Child Custody Matters",
      description:
        "Providing advice and representation in parenting disputes, custody arrangements and parenting orders.",
      icon: Baby,
    },
    {
      title: "Property Settlements",
      description:
        "Helping clients achieve fair and equitable division of assets, liabilities and financial resources following separation.",
      icon: Landmark,
    },
    {
      title: "Spousal Maintenance",
      description:
        "Advice regarding financial support obligations between former partners following relationship breakdown.",
      icon: Coins,
    },
    {
      title: "Binding Financial Agreements",
      description:
        "Preparation and review of financial agreements, including pre-marital, post-marital and separation agreements.",
      icon: FileText,
    },
    {
      title: "Family Violence Matters",
      description:
        "Legal support for individuals seeking protection orders and assistance with family violence-related matters.",
      icon: ShieldAlert,
    },
    {
      title: "Grandparents' Rights",
      description:
        "Advice regarding grandparents' rights and applications relating to children and family relationships.",
      icon: HeartHandshake,
    },
  ];

  return (
    <section
      className={`py-16 lg:py-24 bg-[#1E0A4D] text-white relative overflow-hidden border-b border-[#C99A3D]/25 ${className}`}
    >
      {/* Background Pattern & Dark Ambient Radial Gold Lighting */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-20 mix-blend-luminosity">
        <Image
          src="/images/commitment-pattern.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E0A4D] via-[#160833]/95 to-[#1E0A4D] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,154,61,0.18)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="FAMILY LAW PRACTICE"
          title="Our Family"
          italicWord="Law Services"
          theme="dark"
          align="center"
          className="mb-12 sm:mb-16"
        />

        {/* 8 Services Grid (4 Cols Desktop, 2 Cols Tablet, 1 Col Mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((item, idx) => {
            const IconComponent = item.icon;

            return (
              <div
                key={idx}
                className="group bg-[#260D59]/90 border border-[#C99A3D]/40 hover:border-[#E6B955] p-6 sm:p-7 rounded-2xl transition-all duration-300 shadow-xl flex flex-col justify-between hover:-translate-y-1.5 backdrop-blur-md relative overflow-hidden"
              >
                {/* Subtle Top Gold Accent Line on Hover */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C99A3D] opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Service Icon Container */}
                  <div className="w-12 h-12 rounded-xl bg-[#1E0A4D] border border-[#C99A3D]/50 flex items-center justify-center mb-5 group-hover:bg-[#4E1F88] transition-colors shadow-md">
                    <IconComponent className="w-6 h-6 text-[#E6B955]" />
                  </div>

                  {/* Title */}
                  <h3
                    className="font-serif text-xl sm:text-2xl text-white font-bold mb-3 tracking-tight group-hover:text-[#E6B955] transition-colors"
                    style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 700 }}
                  >
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-xs sm:text-sm text-neutral-300 font-sans font-normal leading-relaxed"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
