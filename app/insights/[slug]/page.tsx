import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { insights, InsightArticle } from "@/lib/data";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import InsightCard from "@/components/InsightCard";
import SectionHeading from "@/components/SectionHeading";
import { Clock, Calendar, ArrowRight, Share2, Quote } from "lucide-react";
import ArticleFAQ, { ArticleFAQItem } from "@/components/ArticleFAQ";
import JsonLd from "@/components/JsonLd";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";

type ProcessedBlock =
  | { type: "h2"; text: string; id: number }
  | { type: "h3"; text: string; id: number }
  | { type: "bullet"; text: string; id: number }
  | { type: "callout"; text: string; id: number }
  | { type: "cta"; buttonText: string; href: string; id: number }
  | { type: "faq"; title: string; items: ArticleFAQItem[]; id: number }
  | { type: "paragraph"; text: string; id: number };

function processContent(content: string[]): ProcessedBlock[] {
  const result: ProcessedBlock[] = [];
  let i = 0;

  while (i < content.length) {
    const block = content[i];

    if (block.startsWith("## ")) {
      const headingText = block.replace("## ", "").trim();
      if (headingText.toLowerCase().includes("frequently asked questions")) {
        const faqItems: ArticleFAQItem[] = [];
        let j = i + 1;
        while (
          j < content.length &&
          (content[j].startsWith("• ") || content[j].startsWith("- "))
        ) {
          const rawBullet = content[j].replace(/^[•-]\s*/, "");
          let question = rawBullet;
          let answer = "";
          if (rawBullet.includes(" — ")) {
            const parts = rawBullet.split(" — ");
            question = parts[0].trim();
            answer = parts.slice(1).join(" — ").trim();
          } else if (rawBullet.includes(" - ")) {
            const parts = rawBullet.split(" - ");
            question = parts[0].trim();
            answer = parts.slice(1).join(" - ").trim();
          } else if (rawBullet.includes("? ")) {
            const qIdx = rawBullet.indexOf("? ");
            question = rawBullet.substring(0, qIdx + 1).trim();
            answer = rawBullet.substring(qIdx + 2).trim();
          }
          faqItems.push({ question, answer });
          j++;
        }

        result.push({
          type: "faq",
          title: headingText,
          items: faqItems,
          id: i,
        });
        i = j;
        continue;
      }

      result.push({ type: "h2", text: headingText, id: i });
      i++;
      continue;
    }

    if (block.startsWith("### ")) {
      result.push({ type: "h3", text: block.replace("### ", ""), id: i });
      i++;
      continue;
    }

    if (block.startsWith("• ") || block.startsWith("- ")) {
      result.push({ type: "bullet", text: block.replace(/^[•-]\s*/, ""), id: i });
      i++;
      continue;
    }

    if (block.startsWith("CALLOUT:")) {
      result.push({ type: "callout", text: block.replace("CALLOUT:", ""), id: i });
      i++;
      continue;
    }

    if (block.startsWith("CTA_BUTTON:")) {
      const [buttonText, href] = block.replace("CTA_BUTTON:", "").split("|");
      result.push({ type: "cta", buttonText, href: href || "/contact", id: i });
      i++;
      continue;
    }

    result.push({ type: "paragraph", text: block, id: i });
    i++;
  }

  return result;
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return insights.map((art) => ({
    slug: art.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = insights.find((a) => a.slug === slug);
  if (!article) return { title: "Insight Not Found" };

  return {
    title: { absolute: `${article.title} | Bombay Lawyers` },
    description: article.excerpt,
    alternates: {
      canonical: `/insights/${article.slug}/`,
    },
    openGraph: {
      title: `${article.title} | Bombay Lawyers`,
      description: article.excerpt,
      images: [{ url: article.image }],
    },
  };
}

export default async function InsightDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = insights.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  // Related articles
  const related = insights.filter((a) => a.slug !== slug).slice(0, 3);
  const blocks = processContent(article.content);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Insights", path: "/insights/" },
            { name: article.title, path: `/insights/${article.slug}/` },
          ]),
          articleSchema(article),
        ]}
      />
      <PageHero
        breadcrumbs={[
          { label: "Insights", href: "/insights" },
          { label: article.category },
        ]}
        eyebrow={article.category.toUpperCase()}
        title={article.title}
      />

      <article className="py-20 lg:py-28 bg-[#FAF8F4] border-b border-[#1A1A1A]/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          {/* Article Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-[#1A1A1A]/10 text-xs font-sans text-[#77736B]">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-[#B39A6B]" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#B39A6B]" />
                <span>{article.readTime}</span>
              </div>
            </div>

          </div>

          {/* Large Hero Featured Image */}
          <div className="relative aspect-[16/9] w-full overflow-hidden shadow-xl mb-12 bg-[#151515]">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 800px"
              className="object-cover"
            />
          </div>

          {/* Article Excerpt Callout */}
          <div className="p-6 sm:p-8 bg-white border-l-2 border-[#B39A6B] border-y border-r border-[#1A1A1A]/10 mb-10 shadow-xs">
            <p className="font-serif text-xl sm:text-2xl text-[#151515] italic leading-relaxed">
              &ldquo;{article.excerpt}&rdquo;
            </p>
          </div>

          {/* Article Paragraphs & Dynamic Sections */}
          <div className="space-y-6 text-base sm:text-lg text-[#33302B] font-sans leading-relaxed">
            {blocks.map((block) => {
              if (block.type === "faq") {
                return (
                  <ArticleFAQ
                    key={block.id}
                    title={block.title}
                    items={block.items}
                  />
                );
              }
              if (block.type === "h2") {
                return (
                  <h2
                    key={block.id}
                    className="font-serif text-2xl sm:text-3xl text-[#151515] font-bold mt-12 mb-4 pt-6 border-t border-[#1A1A1A]/10 flex items-center gap-3"
                    style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                  >
                    <span className="w-4 h-[2px] bg-[#B39A6B]" />
                    <span>{block.text}</span>
                  </h2>
                );
              }
              if (block.type === "h3") {
                return (
                  <h3
                    key={block.id}
                    className="font-serif text-xl sm:text-2xl text-[#1E0A4D] font-semibold mt-8 mb-3"
                    style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                  >
                    {block.text}
                  </h3>
                );
              }
              if (block.type === "bullet") {
                return (
                  <div key={block.id} className="flex items-start gap-3 my-2.5 pl-2 sm:pl-4">
                    <div className="w-2 h-2 rounded-full bg-[#B39A6B] mt-2.5 flex-shrink-0" />
                    <span className="text-base sm:text-lg text-[#33302B] font-sans font-medium leading-relaxed">
                      {block.text}
                    </span>
                  </div>
                );
              }
              if (block.type === "callout") {
                return (
                  <div key={block.id} className="p-6 bg-[#F8F6F3] border-l-4 border-[#B39A6B] rounded-r-xl my-6 shadow-xs">
                    <p className="font-serif text-lg text-[#151515] font-medium italic leading-relaxed">
                      {block.text}
                    </p>
                  </div>
                );
              }
              if (block.type === "cta") {
                return (
                  <div key={block.id} className="my-10 text-center sm:text-left">
                    <Link
                      href={block.href || "/contact"}
                      className="inline-flex items-center gap-3 px-8 py-4 bg-[#1E0A4D] hover:bg-[#260D59] text-white font-serif text-sm uppercase tracking-widest font-bold transition-all duration-300 rounded-lg shadow-lg group"
                      style={{ fontFamily: 'var(--font-cinzel), serif' }}
                    >
                      <span>{block.buttonText}</span>
                      <ArrowRight className="w-4 h-4 text-[#E6B955] group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                );
              }
              return (
                <p key={block.id} className="text-base sm:text-lg text-[#33302B] font-sans leading-relaxed">
                  {block.text}
                </p>
              );
            })}
          </div>

        </div>
      </article>

      {/* Related Insights */}
      {related.length > 0 && (
        <section className="py-24 bg-[#F5F1E8] border-b border-[#1A1A1A]/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <SectionHeading
                eyebrow="CONTINUE READING"
                title="Related"
                italicWord="Perspectives"
                subtitle="Explore further analytical commentary from our legal practice."
              />
              <Link
                href="/insights"
                className="inline-flex items-center gap-1.5 text-xs font-sans uppercase tracking-[0.16em] text-[#151515] hover:text-[#B39A6B] font-semibold border-b border-[#151515] hover:border-[#B39A6B] pb-1 transition-colors self-start sm:self-end"
              >
                <span>All Insights</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((rel) => (
                <InsightCard key={rel.id} article={rel} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}
