import React from "react";

export default function ApproachSection() {
  const pillars = [
    {
      title: "CLIENT FOCUSED",
      description:
        "Our Clients are our priority; we listen, understand and act in their best interests.",
      iconSvg: (
        <svg className="w-10 h-10 fill-[#C99A3D]" viewBox="0 0 24 24">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
        </svg>
      ),
    },
    {
      title: "PRACTICAL SOLUTIONS",
      description:
        "We provide clear and transparent advice to your unique circumstances.",
      iconSvg: (
        <svg className="w-10 h-10 fill-[#C99A3D]" viewBox="0 0 24 24">
          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 6h2v2h-2V7zm0 4h2v6h-2v-6z" />
        </svg>
      ),
    },
    {
      title: "TRUST & INTEGRITY",
      description:
        "We build lasting relationships based on honestly, respect and reliability.",
      iconSvg: (
        <svg className="w-10 h-10 fill-[#C99A3D]" viewBox="0 0 24 24">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
        </svg>
      ),
    },
    {
      title: "RESULTS DRIVEN",
      description:
        "We are committed to achieving the best possible outcome for you.",
      iconSvg: (
        <svg className="w-10 h-10 fill-[#C99A3D]" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#F8F6F3] border-b border-[#EAE3D4] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <span
            className="font-cinzel text-[#C99A3D] text-xs sm:text-sm uppercase tracking-[0.24em] font-bold block mb-3"
            style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
          >
            OUR APPROACH
          </span>
          <h2
            className="font-serif text-[#1E0A4D] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] mb-4"
            style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
          >
            Practical advice. Personal service. Proven results.
          </h2>
          <div className="w-16 h-[2px] bg-[#C99A3D] mx-auto" />
        </div>

        {/* 4 Pillars Grid with Solid Gold Icons & Dividers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#EAE3D4] gap-8 sm:gap-y-12 lg:gap-0">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className="group px-6 lg:px-8 py-4 sm:py-6 flex flex-col items-center text-center transition-all duration-300"
            >
              {/* Solid Gold Icon */}
              <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                {item.iconSvg}
              </div>

              {/* Title */}
              <h3
                className="text-[#1E0A4D] text-base font-extrabold uppercase tracking-wider mb-3 leading-snug group-hover:text-[#C99A3D] transition-colors"
                style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 700 }}
              >
                {item.title}
              </h3>

              {/* Description */}
              <p
                className="text-[#555048] text-xs sm:text-sm leading-relaxed max-w-[250px] font-semibold"
                style={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 600 }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
