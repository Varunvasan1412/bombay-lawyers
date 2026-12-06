import React from "react";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="bg-[#1E0A4D] text-white overflow-hidden border-b border-[#C99A3D]/20">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2">
        {/* Left Half: Text Narrative & Statistics */}
        <div className="px-6 sm:px-10 lg:px-12 xl:px-16 py-12 sm:py-14 lg:py-16 xl:py-20 flex flex-col justify-center max-w-3xl mx-auto lg:max-w-none w-full">
          {/* Eyebrow */}
          <span
            className="font-cinzel text-[#E6B955] text-xs sm:text-sm uppercase tracking-[0.24em] font-bold block mb-3"
            style={{ fontFamily: '"Cinzel", serif', fontWeight: 700 }}
          >
            ABOUT US
          </span>

          {/* Main Title */}
          <h2
            className="font-serif text-white text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 leading-[1.15]"
            style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 700 }}
          >
            Boutique by choice. <br />
            Results by commitment.
          </h2>

          {/* Underline Gold Accent Bar */}
          <div className="w-16 h-[2px] bg-[#C99A3D] mb-6" />

          {/* Description Paragraph */}
          <p
            className="text-white/90 text-sm sm:text-base leading-relaxed mb-8 lg:mb-10 max-w-xl font-medium"
            style={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 500 }}
          >
            We are a Australian boutique law firm committed to delivering exceptional legal advice with a personal touch. Our clients trust us for our integrity, responsiveness and tailored solutions that deliver meaningful outcomes.
          </p>

          {/* Bottom Stats Bar (Responsive 3-Column Grid) */}
          <div className="grid grid-cols-3 divide-x divide-white/20 pt-6 border-t border-white/10 w-full items-center">
            {/* Item 1: Google Reviews Badge */}
            <div className="pr-2 sm:pr-4 flex items-center justify-center lg:justify-start gap-2 sm:gap-3">
              <svg className="w-6 h-6 sm:w-8 sm:h-8 flex-shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  <span
                    className="font-sans font-bold text-white text-xs sm:text-base leading-none"
                    style={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 700 }}
                  >
                    5.0
                  </span>
                  <div className="hidden sm:flex items-center gap-0.5 text-[#E6B955]">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <span
                  className="text-[8px] sm:text-[11px] text-white font-semibold uppercase tracking-wider block"
                  style={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 600 }}
                >
                  500+ Google Reviews
                </span>
              </div>
            </div>

            {/* Item 2: Issues Resolved */}
            <div className="px-2 sm:px-4 text-center lg:text-left">
              <span
                className="font-sans text-sm sm:text-xl lg:text-2xl text-white font-bold block leading-tight mb-0.5"
                style={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 700 }}
              >
                500+
              </span>
              <span
                className="text-[8px] sm:text-[11px] text-white uppercase tracking-wider font-semibold block"
                style={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 600 }}
              >
                ISSUES RESOLVED
              </span>
            </div>

            {/* Item 3: Professionals & Associates */}
            <div className="pl-2 sm:pl-4 text-center lg:text-left">
              <span
                className="font-sans text-sm sm:text-xl lg:text-2xl text-white font-bold block leading-tight mb-0.5"
                style={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 700 }}
              >
                5 +
              </span>
              <span
                className="text-[8px] sm:text-[11px] text-white uppercase tracking-wider font-semibold block"
                style={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 600 }}
              >
                YEARS EXISTENCE
              </span>
            </div>
          </div>
        </div>

        {/* Right Half: Full Cover Image focused on the brand wall and desk */}
        <div className="relative min-h-[360px] sm:min-h-[440px] lg:min-h-full w-full overflow-hidden">
          <Image
            src="/images/Lawyer Office.webp"
            alt="Bombay Lawyers Office Interior"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[18%_center] sm:object-[20%_center] lg:object-[18%_center] xl:object-[22%_center]"
          />
        </div>
      </div>
    </section>
  );
}
