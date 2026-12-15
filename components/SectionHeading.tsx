import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  disclaimer?: string;
  afterDisclaimer?: React.ReactNode;
  title: string;
  italicWord?: string;
  subtitle?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  disclaimer,
  afterDisclaimer,
  title,
  italicWord,
  subtitle,
  align = "left",
  theme = "light",
  className = "",
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={`flex flex-col ${
        align === "center" ? "items-center text-center mx-auto" : "items-start text-left"
      } ${className}`}
    >
      {eyebrow && (
        <div className="inline-flex items-center gap-3 mb-3">
          <span className="w-6 h-[2px] bg-[#C99A3D]" />
          <span
            className={`text-xs sm:text-sm uppercase tracking-[0.24em] font-bold ${
              isDark ? "text-[#E6B955]" : "text-[#7A5C1E]"
            }`}
            style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
          >
            {eyebrow}
          </span>
        </div>
      )}

      {disclaimer && (
        <p
          className={`text-sm sm:text-base md:text-lg lg:text-xl font-bold leading-relaxed mb-3 ${
            isDark ? "text-neutral-200" : "text-[#1E0A4D]"
          }`}
          style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 700 }}
        >
          {disclaimer}
        </p>
      )}

      {afterDisclaimer}

      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] mb-4 ${
          isDark ? "text-white" : "text-[#1E0A4D]"
        }`}
        style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
      >
        {title}{" "}
        {italicWord && (
          <span className={`italic font-bold ${isDark ? "text-[#C99A3D]" : "text-[#8B6A24]"}`}>
            {italicWord}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`text-sm sm:text-base max-w-2xl leading-relaxed font-sans font-medium ${
            isDark ? "text-neutral-300" : "text-[#555048]"
          }`}
          style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
