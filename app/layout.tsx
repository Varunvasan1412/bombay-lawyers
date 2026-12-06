import type { Metadata } from "next";
import { Cormorant_Garamond, Cinzel, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import QuickLinks from "@/components/QuickLinks";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import JsonLd from "@/components/JsonLd";
import { legalServiceSchema, websiteSchema } from "@/lib/schema";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bombaylawyers.com.au"),
  title: {
    default: "Bombay Lawyers | Boutique Law Firm, Cranbourne & Australia-wide",
    template: "%s | Bombay Lawyers",
  },
  description:
    "Immigration, family, criminal, litigation and insolvency lawyers in Cranbourne, helping clients Australia-wide. Book a consultation today.",
  icons: {
    icon: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
  keywords: [
    "lawyers Cranbourne",
    "migration lawyer Melbourne",
    "family lawyer Melbourne",
    "criminal lawyer Melbourne",
    "litigation lawyer Melbourne",
    "insolvency lawyer Melbourne",
  ],
  authors: [{ name: "Bombay Lawyers" }],
  creator: "Bombay Lawyers",
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://bombaylawyers.com.au",
    title: "Bombay Lawyers | Boutique Law Firm, Cranbourne & Australia-wide",
    description:
      "Immigration, family, criminal, litigation and insolvency lawyers in Cranbourne, helping clients Australia-wide. Book a consultation today.",
    siteName: "Bombay Lawyers",
    images: [
      {
        url: "/images/hero-law.jpg",
        width: 1200,
        height: 630,
        alt: "Bombay Lawyers - boutique law firm in Cranbourne, Melbourne",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bombay Lawyers | Boutique Law Firm, Cranbourne & Australia-wide",
    description:
      "Immigration, family, criminal, litigation and insolvency lawyers in Cranbourne, helping clients Australia-wide. Book a consultation today.",
    images: ["/images/hero-law.jpg"],
  },
  verification: {
    google: "IAOcM7D3jw6dtdFqLDHXdwNfuC2xA8DaEvqShcI2PqU",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-AU"
      className={`${cormorant.variable} ${cinzel.variable} ${montserrat.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        {/* Google Tag Manager (official snippet). One container only: GA4 is configured inside GTM. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WFXQGWBB');`,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#F8F6F3] text-[#222222] selection:bg-[#C99A3D] selection:text-[#1E0A4D]"
      >
        <JsonLd data={[legalServiceSchema(), websiteSchema()]} />
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WFXQGWBB"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Header />
        <main className="flex-1">{children}</main>
        <QuickLinks />
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
