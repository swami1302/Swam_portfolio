import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://swam-portfolio.vercel.app/",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
