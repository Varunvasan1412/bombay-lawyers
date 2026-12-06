import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PracticeArea } from "@/lib/data";

interface PracticeAreaCardProps {
  practiceArea: PracticeArea;
}

export default function PracticeAreaCard({ practiceArea }: PracticeAreaCardProps) {
  return (
    <Link
      href={`/practice-areas/${practiceArea.slug}`}
      className="group relative flex flex-col justify-between p-8 sm:p-10 bg-[#160833] border border-[#C99A3D]/40 hover:border-[#E6B955] rounded-2xl transition-all duration-500 overflow-hidden h-full shadow-lg hover:shadow-2xl hover:-translate-y-1.5"
    >
      {/* Background Image corresponding to the topic */}
      <div className="absolute inset-0 z-0">
        <Image
          src={practiceArea.image}
          alt={practiceArea.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover opacity-35 group-hover:opacity-55 group-hover:scale-105 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#160833] via-[#160833]/85 to-[#160833]/55 group-hover:via-[#160833]/70 transition-colors" />
      </div>

      {/* Top Header: Number & Arrow */}
      <div className="relative z-10 flex items-center justify-between mb-8 border-b border-[#C99A3D]/30 group-hover:border-[#C99A3D] pb-4 transition-colors">
        <span
          className="font-serif text-[#E6B955] text-sm font-bold tracking-wider"
          style={{ fontFamily: 'var(--font-cinzel), serif' }}
        >
          {practiceArea.number}
        </span>
        <div className="w-10 h-10 rounded-full border border-[#C99A3D]/40 bg-[#1E0A4D]/80 group-hover:bg-[#C99A3D] group-hover:border-[#E6B955] flex items-center justify-center text-[#E6B955] group-hover:text-[#160833] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
          <ArrowUpRight className="w-5 h-5" />
        </div>
      </div>

      {/* Center Body: Title and Description */}
      <div className="relative z-10 my-auto">
        <h3
          className="font-serif text-2xl sm:text-3xl text-white font-bold tracking-tight mb-4 group-hover:text-[#E6B955] transition-colors leading-snug"
          style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 700 }}
        >
          {practiceArea.title}
        </h3>
        <p
          className="text-sm sm:text-base text-neutral-200 font-sans font-medium leading-relaxed transition-colors"
          style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 500 }}
        >
          {practiceArea.shortDescription}
        </p>
      </div>

      {/* Bottom Footer: Learn More Link */}
      <div className="relative z-10 mt-8 pt-4 border-t border-[#C99A3D]/20 flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-sans font-bold text-[#E6B955] group-hover:text-white transition-colors" style={{ fontFamily: 'var(--font-cinzel), serif' }}>
        <span>Explore Practice Area</span>
        <span className="w-4 h-[1.5px] bg-[#C99A3D] group-hover:bg-[#E6B955] group-hover:w-8 transition-all duration-300" />
      </div>
    </Link>
  );
}
