"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { practiceAreas } from "@/lib/data";
import { ChevronDown, ArrowRight, Menu } from "lucide-react";
import MobileMenu from "./MobileMenu";
import Logo from "./Logo";
import TopBar from "./TopBar";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "HOME", href: "/" },
    { label: "ABOUT", href: "/about" },
    { label: "PRACTICE AREAS", href: "/practice-areas", isDropdown: true },
    { label: "INSIGHTS", href: "/insights" },
    { label: "CONTACT", href: "/contact" },
  ];

  return (
    <>
      <div className="sticky top-0 left-0 right-0 z-40">
        {/* Top Bar */}
        <TopBar />

        {/* Main Navigation Header */}
        <header
          className={`bg-[#F8F6F3] border-b border-[#EAE3D4] transition-all duration-300 ${scrolled
              ? "py-3 sm:py-3.5 shadow-[0_4px_25px_-8px_rgba(30,10,77,0.12)] backdrop-blur-md bg-[#F8F6F3]/98"
              : "py-4 sm:py-5"
            }`}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
            {/* Left: Brand Logo with Monogram */}
            <Logo />

            {/* Center: Main Navigation Menu (Centered between Logo & CTA button) */}
            <nav className="hidden lg:flex flex-1 items-center justify-center space-x-3.5 lg:space-x-5 xl:space-x-8 text-[15px] xl:text-[16px] font-medium uppercase text-[#1E0A4D] font-serif px-2 lg:px-4" style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontWeight: 500, textTransform: 'uppercase' }}>
              {navLinks.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                if (item.isDropdown) {
                  return (
                    <div
                      key={item.label}
                      className="relative"
                      onMouseEnter={() => setDropdownOpen(true)}
                      onMouseLeave={() => setDropdownOpen(false)}
                    >
                      <div className="relative py-1 flex items-center gap-1.5">
                        <Link
                          href={item.href}
                          onClick={() => setDropdownOpen(false)}
                          style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontWeight: 500, textTransform: 'uppercase' }}
                          className={`transition-colors font-serif text-[15px] xl:text-[16px] font-medium uppercase tracking-wider whitespace-nowrap ${isActive
                              ? "text-[#C99A3D]"
                              : "text-[#1E0A4D] hover:text-[#C99A3D]"
                            }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDropdownOpen(!dropdownOpen)}
                          className="cursor-pointer p-1 -m-1"
                          aria-label="Show practice areas"
                          aria-expanded={dropdownOpen}
                          aria-haspopup="true"
                        >
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 text-[#C99A3D] ${dropdownOpen ? "rotate-180" : ""
                              }`}
                          />
                        </button>
                        {/* Active gold underline bar */}
                        {isActive && (
                          <span className="absolute -bottom-2 left-0 right-0 h-[2.5px] bg-[#C99A3D]" />
                        )}
                      </div>

                      {/* Dropdown / Mega Menu */}
                      {dropdownOpen && (
                        <div
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[560px] z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                          onMouseEnter={() => setDropdownOpen(true)}
                          onMouseLeave={() => setDropdownOpen(false)}
                        >
                          <div className="bg-[#1E0A4D] text-[#F8F6F3] border border-[#C99A3D]/40 p-6 shadow-2xl">
                            <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                              <span className="text-[11px] tracking-[0.22em] uppercase text-[#E6B955] font-sans font-semibold">
                                Legal Practice Disciplines
                              </span>
                              <Link
                                href="/practice-areas"
                                className="text-[11px] tracking-[0.16em] uppercase text-neutral-300 hover:text-[#E6B955] flex items-center gap-1.5 font-sans"
                                onClick={() => setDropdownOpen(false)}
                              >
                                <span>View All Services</span>
                                <ArrowRight className="w-3.5 h-3.5 text-[#C99A3D]" />
                              </Link>
                            </div>

                            <div className="grid grid-cols-2 gap-x-6 gap-y-3.5">
                              {[
                                { number: "01", title: "IMMIGRATION LAW", slug: "immigration-law" },
                                { number: "02", title: "FAMILY LAW", slug: "family-law" },
                                { number: "03", title: "CRIMINAL LAW", slug: "criminal-law" },
                                { number: "04", title: "LITIGATION & DISPUTE RESOLUTION", slug: "litigation-dispute-resolution" },
                                { number: "05", title: "INSOLVENCY & LIQUIDATION", slug: "insolvency-liquidation" },
                              ].map((pa) => (
                                <Link
                                  key={pa.slug}
                                  href={`/practice-areas/${pa.slug}`}
                                  onClick={() => setDropdownOpen(false)}
                                  className="group/item flex items-start gap-3.5 p-1.5 -mx-1.5 hover:bg-white/5 transition-colors rounded-sm"
                                >
                                  <span
                                    className="font-serif text-lg sm:text-xl text-[#C99A3D] group-hover/item:text-[#E6B955] font-bold flex-shrink-0 leading-none pt-0.5 tracking-wide transition-colors"
                                    style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                                  >
                                    {pa.number}
                                  </span>
                                  <div>
                                    <p className="text-[13px] font-sans font-medium text-neutral-200 group-hover/item:text-white group-hover/item:translate-x-0.5 transition-all leading-snug">
                                      {pa.title}
                                    </p>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontWeight: 500, textTransform: 'uppercase' }}
                    className={`relative py-1 transition-colors font-serif text-[15px] xl:text-[16px] font-medium uppercase tracking-wider whitespace-nowrap ${isActive
                        ? "text-[#C99A3D]"
                        : "text-[#1E0A4D] hover:text-[#C99A3D]"
                      }`}
                  >
                    <span>{item.label}</span>
                    {/* Active gold underline bar */}
                    {isActive && (
                      <span className="absolute -bottom-2 left-0 right-0 h-[2.5px] bg-[#C99A3D]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: "BOOK A CONSULTATION" CTA Button & Mobile Trigger (Right-aligned) */}
            <div className="flex items-center space-x-4 flex-shrink-0">
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center justify-center px-7 py-3.5 bg-[#1E0A4D] hover:bg-[#4E1F88] text-[#E6B955] text-xs font-cinzel uppercase tracking-[0.2em] font-semibold transition-luxury shadow-md group focus:outline-none focus:ring-1 focus:ring-[#C99A3D]"
              >
                <span>Talk to Lawyer</span>
              </Link>

              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 text-[#1F0F3D] hover:text-[#C5A262] transition-colors focus:outline-none"
                aria-label="Open Mobile Menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile Menu Component */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
