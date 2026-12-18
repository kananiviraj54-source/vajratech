import { company } from "@/data/company";
export function pageMetadata(title, description, path) {
  const fullTitle = `${title} | ${company.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    keywords: [company.name, "Vajra Tech Labs", ...(pageKeywords[path] || [])],
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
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
      title: fullTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}

const pageKeywords = {
  "/": ["custom software development", "web development company Surat", "software development Los Angeles", "local AI development"],
  "/services": ["web development", "custom software development", "AI ML development", "UI UX design", "cloud DevOps services", "mobile app development", "SEO services", "social media advertising"],
  "/about": ["VajraTech Labs Surat", "VajraTech Labs Los Angeles", "software company since 2021"],
  "/industries": ["industry software solutions", "business process automation", "custom business applications"],
  "/solutions": ["local AI solutions", "business automation software", "custom software solutions"],
  "/pricing": ["software development estimate", "software project engagement models"],
  "/contact": ["contact VajraTech Labs", "software development Surat Gujarat", "web development Los Angeles California"],
  "/careers": ["VajraTech Labs careers", "software development careers"],
  "/work": ["VajraTech Labs projects", "software development portfolio"],
};
