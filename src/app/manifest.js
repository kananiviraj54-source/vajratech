import { company } from "@/data/company";

export default function manifest() {
  return {
    name: `${company.name} — Software, Web & AI Development`,
    short_name: "VajraTech",
    description:
      "Custom software, web development, local AI/ML, ERP/CRM, cloud, and SEO/GEO/AEO services in Los Angeles, USA and Surat, India.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#173747",
    icons: [
      {
        src: "/vajratech-icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
