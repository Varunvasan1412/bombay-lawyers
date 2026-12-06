import React from "react";
import Link from "next/link";
import Image from "next/image";

interface LogoProps {
  className?: string;
  theme?: "light" | "dark";
}

export default function Logo({ className = "", theme = "light" }: LogoProps) {
  const isDark = theme === "dark";

  return (
    <Link
      href="/"
      className={`inline-flex items-center group select-none text-left focus:outline-none ${className}`}
      aria-label="Bombay Lawyers Home"
    >
      <div className="relative h-11 sm:h-13 w-44 sm:w-52 flex-shrink-0 transition-transform duration-300 group-hover:scale-[1.02]">
        <Image
          src={isDark ? "/images/footer-logo-alt.webp" : "/images/logo.webp"}
          alt="Bombay Lawyers - Your Rights. Our Expertise."
          fill
          priority
          sizes="(max-width: 640px) 176px, 208px"
          className="object-contain object-left"
        />
      </div>
    </Link>
  );
}
