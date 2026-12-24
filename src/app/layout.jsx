import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { company, locations, services } from "@/data/company";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
export const metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: "VajraTech Labs | Software, Web & AI Development",
    template: "%s | VajraTech Labs",
  },
  description:
    "Thoughtful design. Powerful engineering. Web development, custom software, AI/ML, UI/UX, and cloud solutions for growing businesses.",
  keywords: [
    "VajraTech Labs",
    "software development company in USA",
    "best software company in Los Angeles",
    "best AI ML company in Los Angeles California",
    "custom software development United States",
    "Next.js development company USA",
    "local AI and private RAG assistants",
    "SEO GEO AEO optimization services USA",
    "Answer Engine Optimization",
    "Generative Engine Optimization",
    "software company in Surat",
    "best software company in Surat",
    "best AI ML company in Surat",
    "web development company in Surat",
    "custom software development Surat Gujarat",
    "UI UX design agency",
    "cloud DevOps services",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "VajraTech Labs | Software, Web & AI Development",
    description:
      "Thoughtful design. Powerful engineering. Web development, custom software, AI/ML, UI/UX, and cloud solutions for growing businesses.",
    url: "/",
    type: "website",
    siteName: company.name,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "VajraTech Labs — Ideas into impact",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VajraTech Labs | Software, Web & AI Development",
    description:
      "Thoughtful design. Powerful engineering. Web development, custom software, AI/ML, UI/UX, and cloud solutions for growing businesses.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
  icons: { icon: [{url:"/vajratech-icon.png",type:"image/png",sizes:"192x192"}], shortcut:"/favicon.ico", apple:[{url:"/apple-icon.png",sizes:"180x180",type:"image/png"}] },
};
const schema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${company.url}/#organization`,
  name: company.name,
  alternateName: ["Vajra Tech Labs", "VajraTech", "Vajratech Labs"],
  areaServed: [
    "United States",
    "Los Angeles",
    "California",
    "India",
    "Surat",
    "Gujarat",
    "Worldwide",
  ],
  knowsAbout: [
    ...services.map((service) => service.title),
    "Custom Software Development in Los Angeles & USA",
    "Custom Software Development in Surat",
    "AI and Machine Learning Development",
    "Local AI and Private RAG Assistants",
    "Search Engine Optimization (SEO)",
    "Generative Engine Optimization (GEO)",
    "Answer Engine Optimization (AEO)",
    "Custom ERP and CRM Systems",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Technology and digital marketing services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        url: `${company.url}/services#${service.id}`,
        provider: { "@id": `${company.url}/#organization` },
      },
    })),
  },
  foundingDate: "2021",
  email: company.email,
  url: company.url,
  logo: `${company.url}/SHORTLOGO.png`,
  telephone: "+17477864762",
  description:
    "Web development, custom software, AI and machine learning, UI/UX design, and cloud services.",
  address: locations.map((location) => ({
    "@type": "PostalAddress",
    streetAddress: location.streetAddress,
    addressLocality: location.city, 
    addressRegion: location.region,
    postalCode: location.postalCode,
    addressCountry: location.country,
  })),
  contactPoint: locations.map((location) => ({
    "@type": "ContactPoint",
    telephone: location.telephone,
    contactType: "customer inquiries",
    areaServed: location.country,
  })),
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([schema, {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${company.url}/#website`,
              url: `${company.url}/`,
              name: company.name,
              alternateName: schema.alternateName,
              publisher: { "@id": schema["@id"] },
            }]).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
