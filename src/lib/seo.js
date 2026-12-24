import { company } from "@/data/company";

export function pageMetadata(title, description, path) {
  const fullTitle = `${title} | ${company.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    keywords: [
      company.name,
      "Vajra Tech Labs",
      "VajraTech",
      ...(pageKeywords[path] || []),
    ],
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
          alt: "VajraTech Labs — Software, Web & AI Development Company in Los Angeles, USA & Surat, India",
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

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${company.url}${item.path}`,
    })),
  };
}

export function faqSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

const pageKeywords = {
  "/": [
    "software development company in USA",
    "best software company in Los Angeles",
    "best AI ML company in Los Angeles California",
    "custom software development United States",
    "AI development company USA",
    "web development agency Los Angeles",
    "Next.js development company USA",
    "enterprise software agency California",
    "local AI development USA",
    "private AI assistant for business",
    "private RAG AI chatbot",
    "SEO GEO AEO agency USA",
    "Answer Engine Optimization services USA",
    "Generative Engine Optimization agency California",
    "software company in Surat",
    "best software company in Surat",
    "best AI ML company in Surat",
    "IT company in Surat",
    "web development company in Surat",
    "custom software development Surat Gujarat",
    "ERP CRM software company in Surat",
    "Mota Varachha Digital Valley Surat IT company",
    "full stack development services",
  ],
  "/services": [
    "custom software development services USA",
    "AI ML development company Los Angeles",
    "web development services United States",
    "SEO GEO AEO optimization services USA",
    "Generative Engine Optimization (GEO)",
    "Answer Engine Optimization (AEO)",
    "local AI RAG assistant development",
    "cloud DevOps services USA India",
    "software development services Surat",
    "AI ML development services Surat",
    "web development company Surat",
    "custom ERP CRM development Surat",
    "mobile app development company",
    "UI UX design agency",
    "API integration services",
    "digital marketing and SEO agency",
  ],
  "/about": [
    "VajraTech Labs Los Angeles",
    "VajraTech Labs United States",
    "VajraTech Labs Surat",
    "software company in Los Angeles since 2021",
    "technology partner USA India",
    "custom engineering team California",
    "best IT company in Mota Varachha Surat",
    "Silver Business Point Surat software company",
    "React Next.js Python Ollama tech stack",
    "local AI engineering team",
  ],
  "/industries": [
    "enterprise software solutions USA",
    "healthcare and fintech software Los Angeles",
    "SaaS and startup software development USA",
    "industry software solutions Surat",
    "manufacturing ERP software Gujarat",
    "business process automation",
    "ecommerce development",
    "logistics and wholesale software",
    "real estate and construction CRM",
  ],
  "/solutions": [
    "local AI solutions for US businesses",
    "private RAG AI chatbot for company documents",
    "enterprise workflow automation USA",
    "business automation software Surat",
    "custom ERP software solutions",
    "custom CRM solutions",
    "document processing AI",
    "AI knowledge assistant",
  ],
  "/pricing": [
    "software development cost USA",
    "dedicated development team pricing",
    "software development cost in Surat",
    "website development pricing",
    "software project engagement models",
    "fixed scope software project",
    "AI development project estimate",
  ],
  "/contact": [
    "contact VajraTech Labs Los Angeles",
    "software development Los Angeles California",
    "hire custom software developers USA",
    "hire AI ML developers USA",
    "software company near VIP Circle Mota Varachha Surat",
    "Silver Business Point Digital Valley Surat",
    "software development Surat Gujarat",
    "request software quote",
  ],
  "/careers": [
    "VajraTech Labs careers",
    "website development internship",
    "sales internship",
    "website development internship in Surat",
    "sales internship in Surat",
    "IT internship Mota Varachha Surat",
  ],
  "/work": [
    "VajraTech Labs projects",
    "software development portfolio USA",
    "web development case studies",
    "AI implementation examples",
    "custom software case studies",
  ],
};
