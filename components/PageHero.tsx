import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  breadcrumbs?: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  italicWord?: string;
  description?: string;
  theme?: "light" | "dark";
  bgImage?: string;
  className?: string;
}

export default function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  italicWord,
  description,
  theme = "dark",
  bgImage = "/images/banner_hero.webp",
  className = "",
}: PageHeroProps) {
  const isDark = theme === "dark";

  return (
    <section
      className={`relative w-full min-h-[380px] sm:min-h-[420px] py-16 lg:py-24 overflow-hidden flex items-center border-b ${
        isDark
          ? "bg-[#160833] text-white border-[#C99A3D]/20"
          : "bg-[#F5F1E8] text-[#151515] border-[#1A1A1A]/10"
      } ${className}`}
    >
      {/* Background Banner Image & Dark Gradient Overlay */}
      {isDark && (
        <div className="absolute inset-0 w-full h-full z-0">
          <Image
            src={bgImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom opacity-40 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#160833] via-[#160833]/90 to-[#160833]/70" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,154,61,0.18)_0%,transparent_70%)] pointer-events-none" />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full relative z-10 my-auto">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex items-center space-x-2 text-xs font-sans uppercase tracking-[0.18em] mb-5 text-neutral-300"
          >
            <Link
              href="/"
              className={`hover:text-[#E6B955] transition-colors ${
                isDark ? "text-neutral-300 font-medium" : "text-[#77736B]"
              }`}
            >
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                <ChevronRight className="w-3.5 h-3.5 text-[#C99A3D]" />
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className={`hover:text-[#E6B955] transition-colors ${
                      isDark ? "text-neutral-300 font-medium" : "text-[#77736B]"
                    }`}
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span
                    className={`font-semibold ${
                      isDark ? "text-[#E6B955]" : "text-[#151515]"
                    }`}
                  >
                    {crumb.label}
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        {/* Eyebrow */}
        {eyebrow && (
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-6 h-[2px] bg-[#C99A3D]" />
            <span
              className={`text-xs sm:text-sm uppercase tracking-[0.25em] font-sans font-bold ${
                isDark ? "text-[#E6B955]" : "text-[#C99A3D]"
              }`}
              style={{ fontFamily: 'var(--font-cinzel), serif', fontWeight: 700 }}
            >
              {eyebrow}
            </span>
          </div>
        )}

        {/* Title */}
        <h1
          className={`font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] mb-5 max-w-4xl ${
            isDark ? "text-white" : "text-[#151515]"
          }`}
          style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
        >
          {title}{" "}
          {italicWord && (
            <span className="italic font-bold text-[#E6B955]">
              {italicWord}
            </span>
          )}
        </h1>

        {/* Gold Accent Underline */}
        <div className="w-16 h-[2px] bg-[#C99A3D] mb-5" />

        {/* Description */}
        {description && (
          <p
            className={`font-sans text-base sm:text-lg max-w-2xl leading-relaxed font-medium ${
              isDark ? "text-neutral-200" : "text-[#555048]"
            }`}
            style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
          >
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
