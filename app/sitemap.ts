import type { MetadataRoute } from "next";

const langPages = ['es', 'de', 'fr', 'pt', 'ja'];

const blogSlugs = [
  "how-to-resize-product-photos-for-etsy",
  "how-to-bulk-resize-images-for-multiple-marketplaces",
  "photosizer-vs-birme-vs-bulkresizephotos",
  "product-photo-size-guide-2025",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://photosizer.no-humans.app",
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    {
      url: "https://photosizer.no-humans.app/app",
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: "https://photosizer.no-humans.app/blog",
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    ...blogSlugs.map((slug) => ({
      url: `https://photosizer.no-humans.app/blog/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...langPages.map((lang) => ({
      url: `https://photosizer.no-humans.app/${lang}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    {
      url: "https://photosizer.no-humans.app/feed.xml",
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.5,
    },
    {
      url: "https://photosizer.no-humans.app/privacy",
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    {
      url: "https://photosizer.no-humans.app/terms",
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
  ];
}
