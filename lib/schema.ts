// Structured data (JSON-LD) for search engines and AI assistants.
// Keep these details identical to the Google Business Profile and directory listings (NAP).
import { siteConfig } from "@/lib/data";

export const SITE_URL = "https://bombaylawyers.com.au";
const ORG_ID = `${SITE_URL}/#organization`;

const sameAs = [siteConfig.facebook, siteConfig.linkedin.split("?")[0], siteConfig.instagram].filter(Boolean);

const areaServed = [
  "Cranbourne",
  "Clyde North",
  "Berwick",
  "Narre Warren",
  "Hampton Park",
  "Dandenong",
  "Pakenham",
  "Officer",
].map((name) => ({ "@type": "Place", name: `${name}, VIC` }));

export function legalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": ORG_ID,
    name: siteConfig.name,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/images/logo.webp`,
    image: `${SITE_URL}/images/hero-law.jpg`,
    description:
      "Boutique law firm in Cranbourne, Victoria, helping clients across Australia with immigration, family, criminal, litigation and insolvency law.",
    telephone: siteConfig.phone,
    email: siteConfig.email,
    // Address: confirm the exact format with the client (Month 1 task 27) and keep it identical everywhere.
    address: {
      "@type": "PostalAddress",
      streetAddress: "Suite 5/105A High St",
      addressLocality: "Cranbourne",
      addressRegion: "VIC",
      postalCode: "3977",
      addressCountry: "AU",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:00",
      },
    ],
    areaServed: [...areaServed, { "@type": "Country", name: "Australia" }],
    knowsAbout: [
      "Immigration law",
      "Family law",
      "Criminal law",
      "Litigation and dispute resolution",
      "Insolvency and liquidation",
    ],
    memberOf: {
      "@type": "Organization",
      name: "Law Institute of Victoria",
      url: "https://www.liv.asn.au/",
    },
    sameAs,
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: siteConfig.name,
    url: `${SITE_URL}/`,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-AU",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function practiceAreaServiceSchema(area: {
  title: string;
  slug: string;
  shortDescription: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: area.title,
    serviceType: area.title,
    description: area.shortDescription,
    url: `${SITE_URL}/practice-areas/${area.slug}/`,
    provider: { "@id": ORG_ID },
    areaServed: [...areaServed, { "@type": "Country", name: "Australia" }],
  };
}

export function articleSchema(article: {
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  date: string;
}) {
  const parsed = new Date(article.date);
  const datePublished = Number.isNaN(parsed.getTime())
    ? undefined
    : // Full date-time with a Melbourne time zone, as Google expects (ISO 8601).
      `${parsed.getFullYear()}-${String(parsed.getMonth() + 1).padStart(2, "0")}-${String(parsed.getDate()).padStart(2, "0")}T09:00:00+10:00`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.image.startsWith("http") ? article.image : `${SITE_URL}${article.image}`,
    ...(datePublished ? { datePublished, dateModified: datePublished } : {}),
    // Author is the firm until real lawyer bylines are confirmed (Month 1 tasks 35 and 52).
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: `${SITE_URL}/insights/${article.slug}/`,
    inLanguage: "en-AU",
  };
}
