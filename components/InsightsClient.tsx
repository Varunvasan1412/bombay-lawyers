"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Search } from "lucide-react";
import { InsightArticle } from "@/lib/data";
import InsightCard from "./InsightCard";

interface InsightsClientProps {
  initialArticles: InsightArticle[];
}

export default function InsightsClient({ initialArticles }: InsightsClientProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(4);

  const categories = [
    "All",
    ...Array.from(new Set(initialArticles.map((art) => art.category))),
  ];

  const filteredArticles = initialArticles.filter((art) => {
    const matchesCategory =
      selectedCategory === "All" || art.category === selectedCategory;
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featured = initialArticles[0];
  const displayArticles = filteredArticles.slice(0, visibleCount);

  return (
    <div className="space-y-16">
      {/* Featured Article Hero (Shown when All is selected and no search) */}
      {selectedCategory === "All" && !searchQuery && featured && (
        <div className="bg-white border border-[#1A1A1A]/10 p-6 sm:p-10 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Image */}
            <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden bg-[#151515]">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
              <div className="absolute top-4 left-4 bg-[#151515]/90 backdrop-blur-xs text-[#B39A6B] px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] font-sans font-semibold border border-white/10">
                Featured Analysis
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="flex items-center gap-3 text-xs text-[#77736B] font-sans mb-3">
                <span className="text-[#B39A6B] font-medium">{featured.category}</span>
                <span>&bull;</span>
                <span>{featured.date}</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#151515] font-light leading-snug tracking-tight mb-4 hover:text-[#8F7649] transition-colors">
                <Link href={`/insights/${featured.slug}`}>
                  {featured.title}
                </Link>
              </h2>

              <p className="text-sm text-[#555048] font-sans leading-relaxed mb-6">
                {featured.excerpt}
              </p>

              <div className="pt-4 border-t border-[#1A1A1A]/10 flex items-center justify-between">
                <span className="text-xs text-neutral-500 font-sans">
                  {featured.readTime}
                </span>

                <Link
                  href={`/insights/${featured.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.16em] font-semibold text-[#151515] hover:text-[#B39A6B] transition-colors"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Category Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#1A1A1A]/10">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setVisibleCount(4);
              }}
              className={`px-4 py-2 text-xs font-sans uppercase tracking-[0.14em] font-medium transition-colors border ${
                selectedCategory === cat
                  ? "bg-[#151515] text-[#F5F1E8] border-[#151515]"
                  : "bg-white/80 text-[#555048] border-[#1A1A1A]/10 hover:border-[#B39A6B]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[260px]">
          <Search className="w-4 h-4 text-[#77736B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search publications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-[#1A1A1A]/15 text-xs text-[#1A1A1A] font-sans outline-none focus:border-[#B39A6B] transition-colors"
          />
        </div>
      </div>

      {/* Articles Grid */}
      {displayArticles.length === 0 ? (
        <div className="text-center py-16 bg-white border border-[#1A1A1A]/10">
          <p className="font-serif text-2xl text-[#151515] mb-2 font-light">
            No matching perspectives found.
          </p>
          <p className="text-xs text-[#77736B] font-sans">
            Try adjusting your search criteria or resetting filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayArticles.map((art) => (
            <InsightCard key={art.id} article={art} />
          ))}
        </div>
      )}

      {/* Pagination / Load More UI */}
      {visibleCount < filteredArticles.length && (
        <div className="text-center pt-8">
          <button
            onClick={() => setVisibleCount((prev) => prev + 3)}
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-[#1A1A1A] text-[#1A1A1A] text-xs font-sans uppercase tracking-[0.16em] font-semibold hover:bg-[#151515] hover:text-[#F5F1E8] transition-luxury"
          >
            <span>Load More Articles</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#B39A6B]" />
          </button>
        </div>
      )}
    </div>
  );
}
