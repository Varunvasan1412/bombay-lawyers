"use client";

import React, { useState } from "react";
import Link from "next/link";
import { practiceAreas, siteConfig } from "@/lib/data";
import { ChevronDown, ArrowRight, X, Phone, Mail, MapPin } from "lucide-react";
import Logo from "./Logo";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [practiceOpen, setPracticeOpen] = useState(false);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
      className="fixed inset-0 z-50 bg-[#151515] text-[#F5F1E8] flex flex-col justify-between overflow-y-auto animate-in fade-in duration-300"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
        <Logo theme="dark" />
        <button
          onClick={onClose}
          aria-label="Close Navigation Menu"
          className="p-2.5 rounded-full border border-white/15 text-[#F5F1E8] hover:border-[#B39A6B] hover:text-[#B39A6B] transition-colors focus:outline-none focus:ring-1 focus:ring-[#B39A6B]"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Nav Links */}
      <div className="px-6 py-8 flex-1 flex flex-col space-y-6">
        <nav className="flex flex-col space-y-4">
          <Link
            href="/"
            onClick={onClose}
            className="text-2xl font-serif font-medium tracking-wide py-2 text-[#F5F1E8] hover:text-[#B39A6B] transition-colors flex items-center justify-between border-b border-white/5"
            style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontWeight: 500 }}
          >
            <span>Home</span>
            <span className="text-xs font-sans tracking-widest text-[#B39A6B] font-medium">01</span>
          </Link>

          <Link
            href="/about"
            onClick={onClose}
            className="text-2xl font-serif font-medium tracking-wide py-2 text-[#F5F1E8] hover:text-[#B39A6B] transition-colors flex items-center justify-between border-b border-white/5"
            style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontWeight: 500 }}
          >
            <span>About Us</span>
            <span className="text-xs font-sans tracking-widest text-[#B39A6B] font-medium">02</span>
          </Link>

          {/* Practice Areas Accordion */}
          <div className="border-b border-white/5 pb-2">
            <button
              onClick={() => setPracticeOpen(!practiceOpen)}
              className="w-full text-2xl font-serif font-medium tracking-wide py-2 text-left flex items-center justify-between text-[#F5F1E8] hover:text-[#B39A6B] transition-colors focus:outline-none"
              style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontWeight: 500 }}
              aria-expanded={practiceOpen}
            >
              <span>Practice Areas</span>
              <div className="flex items-center space-x-3">
                <span className="text-xs font-sans tracking-widest text-[#B39A6B] font-medium">03</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#B39A6B] transition-transform duration-300 ${
                    practiceOpen ? "rotate-180" : ""
                  }`}
                />
              </div>
            </button>

            {practiceOpen && (
              <div className="mt-2 pl-4 flex flex-col space-y-3 py-3 border-l border-[#B39A6B]/30 animate-in slide-in-from-top-2 duration-200">
                <Link
                  href="/practice-areas"
                  onClick={onClose}
                  className="text-xs tracking-widest uppercase text-[#B39A6B] font-medium hover:underline flex items-center gap-1.5 pb-1"
                >
                  <span>View All Services</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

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
                    onClick={onClose}
                    className="text-sm font-sans font-medium text-neutral-300 hover:text-white flex items-center justify-between py-1 transition-colors"
                  >
                    <span>{pa.title}</span>
                    <span className="text-sm font-serif text-[#B39A6B] font-bold">{pa.number}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/insights"
            onClick={onClose}
            className="text-2xl font-serif font-medium tracking-wide py-2 text-[#F5F1E8] hover:text-[#B39A6B] transition-colors flex items-center justify-between border-b border-white/5"
            style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontWeight: 500 }}
          >
            <span>Insights</span>
            <span className="text-xs font-sans tracking-widest text-[#B39A6B] font-medium">04</span>
          </Link>

          <Link
            href="/contact"
            onClick={onClose}
            className="text-2xl font-serif font-medium tracking-wide py-2 text-[#F5F1E8] hover:text-[#B39A6B] transition-colors flex items-center justify-between border-b border-white/5"
            style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontWeight: 500 }}
          >
            <span>Contact</span>
            <span className="text-xs font-sans tracking-widest text-[#B39A6B] font-medium">05</span>
          </Link>
        </nav>

        {/* Action Button */}
        <div className="pt-4">
          <Link
            href="/contact"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 bg-[#1E0F3D] text-[#C5A262] font-serif font-semibold tracking-[0.18em] text-xs uppercase border border-[#C5A262]/30 hover:bg-[#2A1654] transition-colors shadow-lg"
          >
            <span>BOOK A CONSULTATION</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Footer Info */}
      <div className="px-6 py-6 bg-[#1C1C1C] border-t border-white/10 text-xs text-neutral-400 space-y-2">
        <div className="flex items-center gap-2 text-neutral-300">
          <Phone className="w-3.5 h-3.5 text-[#B39A6B] flex-shrink-0" />
          <span>{siteConfig.phone}</span>
        </div>
        <div className="flex items-center gap-2 text-neutral-300">
          <Mail className="w-3.5 h-3.5 text-[#B39A6B] flex-shrink-0" />
          <span>{siteConfig.email}</span>
        </div>
        <div className="flex items-center gap-2 text-neutral-400">
          <MapPin className="w-3.5 h-3.5 text-[#B39A6B] flex-shrink-0" />
          <span>{siteConfig.address}</span>
        </div>
      </div>
    </div>
  );
}
