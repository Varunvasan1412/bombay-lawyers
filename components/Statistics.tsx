"use client";

import React, { useEffect, useRef, useState } from "react";
import { statistics } from "@/lib/data";

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          const duration = 1600; // ms
          const start = performance.now();

          const step = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easeOutProgress * value));

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setCount(value);
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <span ref={ref} className="font-serif font-light tabular-nums">
      {count}
      <span className="text-[#B39A6B] ml-0.5">{suffix}</span>
    </span>
  );
}

export default function Statistics() {
  return (
    <section className="py-20 lg:py-24 bg-[#1E1E1E] text-[#F5F1E8] border-y border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {statistics.map((stat, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${
                idx !== 0 ? "pt-6 lg:pt-0 lg:pl-8" : ""
              }`}
            >
              <div className="text-4xl sm:text-5xl lg:text-6xl text-[#F5F1E8] mb-3">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>

              <div className="flex flex-col">
                <span className="text-sm font-sans uppercase tracking-[0.14em] font-medium text-neutral-200 mb-1">
                  {stat.label}
                </span>
                {stat.subtext && (
                  <span className="text-xs text-neutral-400 font-sans leading-relaxed">
                    {stat.subtext}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
