import type { Metadata } from "next";
import { Tajawal, Outfit } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "LEDICO | الرائدة الماسية للاستشارات الهندسية",
    template: "%s | LEDICO",
  },
  description:
    "شركة هندسية سعودية مرخصة ومعتمدة من الهيئة السعودية للمهندسين. حلول هندسية متكاملة في التصميم والإشراف وإدارة المشاريع والسلامة والبنية التحتية.",
  keywords: [
    "استشارات هندسية",
    "LEDICO",
    "الرائدة الماسية",
    "مكتب هندسي",
    "جدة",
    "الرياض",
    "السلامة",
    "البنية التحتية",
    "تصميم معماري",
    "إشراف هندسي",
  ],
  authors: [{ name: "LEDICO" }],
  openGraph: {
    title: "LEDICO | الرائدة الماسية للاستشارات الهندسية",
    description:
      "شريك هندسي موثوق يقدم حلولًا متكاملة تغطي جميع التخصصات",
    locale: "ar_SA",
    type: "website",
    siteName: "LEDICO",
  },
};

// JSON-LD structured data — static, trusted content (no user input)
const jsonLdString = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "الرائدة الماسية للاستشارات الهندسية",
  alternateName: "LEDICO",
  url: "https://ledico.com.sa",
  logo: "https://ledico.com.sa/logos/ledico-wordmark.svg",
  description:
    "شركة هندسية سعودية مرخصة ومعتمدة من الهيئة السعودية للمهندسين",
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "طريق الأمير ماجد، حي الربوة",
      addressLocality: "جدة",
      postalCode: "23449",
      addressCountry: "SA",
    },
    {
      "@type": "PostalAddress",
      addressLocality: "الرياض",
      addressCountry: "SA",
    },
  ],
  telephone: "+966543441110",
  email: "info@ledico.com.sa",
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "ISO 9001:2015",
      credentialCategory: "Quality Management",
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "ISO 14001:2015",
      credentialCategory: "Environmental Management",
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "ISO 45001:2018",
      credentialCategory: "Occupational Health & Safety",
    },
  ],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${tajawal.variable} ${outfit.variable} antialiased`}
    >
      <head>
        <Script
          id="json-ld"
          type="application/ld+json"
          strategy="afterInteractive"
        >
          {jsonLdString}
        </Script>
      </head>
      <body className="min-h-screen bg-void text-foreground">
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
