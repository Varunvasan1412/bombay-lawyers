"use client";

import React, { useState, useEffect, useRef } from "react";
import { Quote, Star, ShieldCheck, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { siteConfig } from "@/lib/data";

interface TestimonialItem {
  id: number | string;
  author: string;
  rating: number;
  quote: string;
  date?: string;
}

// Shape of the Featurable API response (only the fields we use).
interface FeaturableReview {
  reviewId: string;
  reviewer?: { displayName?: string; isAnonymous?: boolean };
  starRating?: number | string;
  comment?: string;
  createTime?: string;
}

const STAR_WORDS: Record<string, number> = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };

function toStars(value: number | string | undefined): number {
  const n = typeof value === "number" ? value : STAR_WORDS[String(value).toUpperCase()] ?? Number(value);
  return Number.isFinite(n) ? Math.min(5, Math.max(1, Math.round(n))) : 5;
}

function formatDate(iso?: string): string | undefined {
  if (!iso) return undefined;
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? undefined
    : d.toLocaleDateString("en-AU", { month: "short", year: "numeric" });
}

export default function TestimonialSlider() {
  // Old hardcoded reviews (copies of Google reviews), replaced by live Google reviews via Featurable.
  // Kept here commented out for reference.
  const savedReviews: TestimonialItem[] = [
    /*
    {
      id: 1,
      author: "Bhawana B",
      rating: 5,
      quote:
        "Bombay Migrations Australia, provided exceptional support throughout to secure my Permanent residency. Both Sarabjeet and Monalisa, demonstrated professionalism, transparency, and responsiveness at every stage—from documentation to submission. Their attention to detail and client-focused approach made the entire process seamless and efficient. We highly recommend Bombay Migrations Australia as a reliable and knowledgeable migration consultancy for organisations navigating the complexities of Australian immigration pathways.\n\nA heartfelt thank you to Sarabjeet and Monalisa for their unwavering persistence and timely communication. With their dedicated support, I was able to successfully secure my permanent residency within the expected timeframe. Lots of Blessings from Naresh Kumar Verma and Bhawana :)",
    },
    {
      id: 2,
      author: "Vishal lagishetty",
      rating: 5,
      quote:
        "Highly recommended Bombay Migrations Australia for all type of migration services. They are knowledgeable very professional and responsive. I would definitely recommend this service if you need trustworthy and reliable Migration services. Special thanks to Monalisa Singh she treated me very patiently and explained the whole process step by step in details.",
    },
    {
      id: 3,
      author: "Parmjeet Singh",
      rating: 5,
      quote:
        "Very responsible and very good service specially the way Monalisa Singh explained and goes into the depth of every aspect of the case . Thanks once again.",
    },
    {
      id: 4,
      author: "Shahbaz Walia",
      rating: 5,
      quote:
        "Had a great experience interacting with Immigration Lawyer Monalisa Singh Chawla. She guided me very well and explained me the immigration process via a very professional and polite approach. Interaction Experience was amazing.",
    },
    {
      id: 5,
      author: "Garry singh",
      rating: 5,
      quote:
        "Graet service by Bombay migrations .\nThey make us understand all the process of my mom n dads PR files.\nAll the proess Is very smooth.\nThe fee is fare.\nThanks again",
    },
    */
  ];

  const [clientReviews, setClientReviews] = useState<TestimonialItem[]>(savedReviews);
  const [summary, setSummary] = useState<{ rating: number; count: number; url: string } | null>(null);

  // Load live Google reviews through Featurable (no API key needed; widget ID only).
  useEffect(() => {
    const widgetId = siteConfig.featurableWidgetId;
    if (!widgetId) return;
    let cancelled = false;
    fetch(`https://featurable.com/api/v1/widgets/${widgetId}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => {
        if (cancelled || !data?.success) return;
        const live: TestimonialItem[] = ((data.reviews ?? []) as FeaturableReview[])
          .filter((r) => r.comment && r.comment.trim().length > 0)
          .sort((a, b) => (b.createTime ?? "").localeCompare(a.createTime ?? ""))
          .map((r) => ({
            id: r.reviewId,
            author: r.reviewer?.isAnonymous ? "Google user" : r.reviewer?.displayName ?? "Google user",
            rating: toStars(r.starRating),
            quote: r.comment!.trim(),
            date: formatDate(r.createTime),
          }));
        if (live.length > 0) setClientReviews(live);
        const count = Number(data.totalReviewCount);
        const rating = Number(data.averageRating);
        if (count > 0 && rating > 0) {
          setSummary({ rating, count, url: data.profileUrl || siteConfig.googleMapsUrl });
        }
      })
      .catch(() => {
        /* keep the saved reviews */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Responsive visible cards count
  useEffect(() => {
    const updateVisibleCards = () => {
      if (typeof window === "undefined") return;
      if (window.innerWidth < 768) {
        setVisibleCards(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    };

    updateVisibleCards();
    window.addEventListener("resize", updateVisibleCards);
    return () => window.removeEventListener("resize", updateVisibleCards);
  }, []);

  const maxIndex = Math.max(0, clientReviews.length - visibleCards);
  const safeCurrentIndex = Math.min(currentIndex, maxIndex);

  // Autoplay functionality
  useEffect(() => {
    if (isPaused || maxIndex === 0) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5500);

    return () => clearInterval(timer);
  }, [isPaused, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) {
      handleNext();
    } else if (distance < -50) {
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Hide the whole section until live reviews have loaded (or if they cannot be loaded).
  if (clientReviews.length === 0) return null;

  return (
    <section
      className="py-12 sm:py-16 lg:py-24 bg-[#1E0A4D] text-white relative overflow-hidden border-b border-[#C99A3D]/20 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Ambient Radial Gold Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,154,61,0.15)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full border border-[#C99A3D]/10 pointer-events-none hidden sm:block" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full border border-[#C99A3D]/10 pointer-events-none hidden sm:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Heading & Desktop Controls Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-6">
          <div className="w-full text-center sm:text-left">
            <SectionHeading
              eyebrow="TESTIMONIALS"
              title="What Our"
              italicWord="Clients Say"
              align="center"
              theme="dark"
              className="mb-0"
            />
          </div>
        </div>

        {/* Carousel Viewport with Side Arrows */}
        <div className="relative group">
          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            aria-label="Previous Testimonials"
            className="absolute -left-2 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#1E0A4D]/90 border border-[#C99A3D] text-[#E6B955] hover:bg-[#C99A3D] hover:text-[#1E0A4D] shadow-[0_4px_20px_rgba(0,0,0,0.5)] flex items-center justify-center transition-all duration-200 cursor-pointer backdrop-blur-sm hover:scale-105 active:scale-95"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            aria-label="Next Testimonials"
            className="absolute -right-2 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#1E0A4D]/90 border border-[#C99A3D] text-[#E6B955] hover:bg-[#C99A3D] hover:text-[#1E0A4D] shadow-[0_4px_20px_rgba(0,0,0,0.5)] flex items-center justify-center transition-all duration-200 cursor-pointer backdrop-blur-sm hover:scale-105 active:scale-95"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Sliding Cards Track */}
          <div
            className="overflow-hidden px-1 py-3 -mx-2 sm:-mx-3"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${safeCurrentIndex * (100 / visibleCards)}%)`,
              }}
            >
              {clientReviews.map((item) => (
                <div
                  key={item.id}
                  className="flex-shrink-0 px-2 sm:px-3 w-full md:w-1/2 lg:w-1/3 flex"
                >
                  <div className="w-full relative rounded-2xl p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between overflow-hidden bg-[#260D59] border border-[#C99A3D] shadow-[0_20px_40px_rgba(201,154,61,0.25)] ring-1 ring-[#C99A3D]/50 hover:shadow-[0_25px_50px_rgba(201,154,61,0.35)] hover:-translate-y-1">
                    {/* Top Gold Accent Progress Line */}
                    <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C99A3D] via-[#E6B955] to-[#C99A3D]" />

                    <div>
                      {/* Top Row: 5 Stars Rating & Quote Icon */}
                      <div className="flex items-center justify-between mb-4 sm:mb-5">
                        <div className="flex items-center gap-1 text-[#E6B955]">
                          {[...Array(item.rating)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 fill-[#E6B955] text-[#E6B955]"
                            />
                          ))}
                        </div>

                        <div className="w-8 h-8 rounded-full flex items-center justify-center bg-[#C99A3D]/20 text-[#E6B955] shadow-sm">
                          <Quote className="w-3.5 h-3.5" />
                        </div>
                      </div>

                      {/* Quote Review Body with balanced scroll for long reviews */}
                      <div
                        className="text-xs sm:text-[13px] font-sans font-normal leading-relaxed mb-6 text-neutral-200 max-h-[220px] overflow-y-auto pr-1 space-y-2.5 [scrollbar-width:thin] [scrollbar-color:rgba(201,154,61,0.4)_transparent]"
                        style={{
                          fontFamily: "var(--font-montserrat), sans-serif",
                        }}
                      >
                        {item.quote.split("\n\n").map((para, pIdx) => (
                          <p key={pIdx} className="whitespace-pre-line">
                            {para}
                          </p>
                        ))}
                      </div>
                    </div>

                    {/* Footer Author Tag */}
                    <div className="pt-4 border-t border-[#C99A3D]/25 flex items-center gap-2 mt-auto">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E6B955] flex-shrink-0" />
                      <span className="text-[12px] sm:text-[13px] font-sans font-semibold text-neutral-100 truncate">
                        {item.author}
                      </span>
                      <span className="ml-auto text-[11px] font-sans text-neutral-300 whitespace-nowrap">
                        Google review{item.date ? ` \u00b7 ${item.date}` : ""}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className="flex items-center justify-center h-6 min-w-6 px-0.5 cursor-pointer"
            >
              <span
                aria-hidden="true"
                className={`block h-2 transition-all duration-300 rounded-full ${
                safeCurrentIndex === idx
                  ? "w-8 bg-[#E6B955]"
                  : "w-2 bg-white/30 hover:bg-white/60"
              }`}
              />
            </button>
          ))}
        </div>

        {/* Bottom Trust Badge */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-6 sm:pt-8 mt-6 border-t border-white/10 max-w-4xl mx-auto text-center">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#E6B955]" />
            <span
              className="text-xs font-sans font-semibold uppercase tracking-wider text-neutral-300"
              style={{ fontFamily: "var(--font-cinzel), serif" }}
            >
              {summary
                ? `${summary.rating.toFixed(1)} \u2605 from ${summary.count} Google reviews`
                : "5.0 Star Rated \u2022 Google Reviews"}
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-sans font-semibold">
            <a
              href={summary?.url || siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E6B955] underline underline-offset-4 hover:text-white transition-colors"
            >
              Read all reviews on Google
            </a>
            <a
              href={siteConfig.googleReviewLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E6B955] underline underline-offset-4 hover:text-white transition-colors"
            >
              Leave a review
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
