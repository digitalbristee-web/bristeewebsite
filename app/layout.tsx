import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://metaadsgrowth.example.com"),
  title: {
    default: "Bristee Meta Ads Expert | Predictable Lead Generation Systems",
    template: "%s | Bristee Meta Ads Expert"
  },
  description:
    "Premium Meta Ads strategy and lead generation systems for business owners who want a predictable flow of qualified prospects and booked strategy calls.",
  keywords: [
    "Meta Ads expert",
    "Facebook Ads strategist",
    "lead generation specialist",
    "customer acquisition system",
    "Meta Ads management"
  ],
  openGraph: {
    title: "Bristee Meta Ads Expert | Predictable Lead Generation Systems",
    description:
      "Get a proven Meta Ads growth system designed to attract, qualify, and generate leads consistently.",
    url: "https://metaadsgrowth.example.com",
    siteName: "Bristee Meta Ads Expert",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Bristee Meta Ads Expert | Predictable Lead Generation Systems",
    description:
      "Turn cold traffic into qualified leads with a premium customer acquisition system."
  },
  robots: {
    index: true,
    follow: true
  }
};

const schema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Bristee Meta Ads Expert",
  description:
    "Meta Ads strategy and customer acquisition systems for predictable lead generation.",
  serviceType: "Meta Ads Strategy and Lead Generation",
  areaServed: "Worldwide",
  url: "https://metaadsgrowth.example.com",
  sameAs: ["https://www.linkedin.com"],
  founder: {
    "@type": "Person",
    name: "Bristee Meta Ads Expert",
    jobTitle: "Meta Ads Strategist"
  },
  offers: {
    "@type": "Offer",
    name: "Free Growth Strategy Call",
    category: "Marketing Consultation"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {children}
      </body>
    </html>
  );
}
