import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { InsightArticle } from "@/lib/data";

interface InsightCardProps {
  article: InsightArticle;
}

export default function InsightCard({ article }: InsightCardProps) {
  return (
    <article className="group bg-white rounded-xl border border-[#EAE3D4] hover:border-[#C99A3D] flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-[0_12px_35px_rgba(201,154,61,0.18)] hover:-translate-y-1.5 overflow-hidden h-full">
      {/* Top Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#160833]">
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Body Content */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Metadata Bar */}
          <div className="flex items-center justify-between text-xs text-[#555048] font-semibold mb-3 pb-3 border-b border-[#EAE3D4]">
            <span
              className="text-[#C99A3D] font-bold text-[11px] uppercase tracking-wider block"
              style={{ fontFamily: '"Cinzel", serif', fontWeight: 700 }}
            >
              {article.category}
            </span>
            <div className="flex items-center gap-1.5 text-[#555048]">
              <Clock className="w-3.5 h-3.5 text-[#C99A3D]" />
              <span style={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 600 }}>
                {article.readTime}
              </span>
            </div>
          </div>

          {/* Article Title */}
          <h3
            className="font-serif text-lg sm:text-xl text-[#1E0A4D] font-bold leading-snug tracking-tight mb-3 group-hover:text-[#C99A3D] transition-colors"
            style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 700 }}
          >
            <Link href={`/insights/${article.slug}`}>
              {article.title}
            </Link>
          </h3>

          {/* Excerpt */}
          <p
            className="text-xs text-[#555048] font-sans font-medium leading-relaxed line-clamp-3 mb-6"
            style={{ fontFamily: '"Montserrat", sans-serif', fontWeight: 500 }}
          >
            {article.excerpt}
          </p>
        </div>

        {/* Read Article CTA Footer */}
        <div className="pt-4 border-t border-[#EAE3D4] flex items-center justify-end">
          <Link
            href={`/insights/${article.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-sans uppercase tracking-[0.16em] font-bold text-[#1E0A4D] group-hover:text-[#C99A3D] transition-colors"
          >
            <span style={{ fontFamily: '"Cinzel", serif', fontWeight: 700 }}>Read</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C99A3D] group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
}
