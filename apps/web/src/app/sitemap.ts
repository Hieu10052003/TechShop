import type { MetadataRoute } from "next";
import { MOCK_PRODUCTS } from "@/data/products";
import { BLOG_POSTS } from "@/data/blog";
import { HELP_ARTICLES } from "@/data/help";
import { CATEGORIES, BRANDS } from "@/constants";
import { siteConfig } from "@/config/site";

const STATIC_ROUTES = [
  { path: "/", priority: 1.0, changeFrequency: "daily" as const },
  { path: "/products", priority: 0.9, changeFrequency: "daily" as const },
  { path: "/categories", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/brands", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/flash-sale", priority: 0.9, changeFrequency: "daily" as const },
  { path: "/promotions", priority: 0.9, changeFrequency: "daily" as const },
  { path: "/vouchers", priority: 0.7, changeFrequency: "weekly" as const },
  { path: "/blog", priority: 0.8, changeFrequency: "daily" as const },
  { path: "/help", priority: 0.6, changeFrequency: "weekly" as const },
  { path: "/faq", priority: 0.6, changeFrequency: "weekly" as const },
  { path: "/contact", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/careers", priority: 0.6, changeFrequency: "weekly" as const },
  { path: "/stores", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/policies", priority: 0.4, changeFrequency: "monthly" as const },
  { path: "/track", priority: 0.3, changeFrequency: "monthly" as const },
  { path: "/compare", priority: 0.5, changeFrequency: "weekly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map(
    ({ path, priority, changeFrequency }) => ({
      url: `${siteConfig.url}${path}`,
      lastModified: now,
      changeFrequency,
      priority,
    })
  );

  const productEntries: MetadataRoute.Sitemap = MOCK_PRODUCTS.map((p) => ({
    url: `${siteConfig.url}/products/${p.slug}`,
    lastModified: new Date(p.updatedAt),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const categoryEntries: MetadataRoute.Sitemap = CATEGORIES.map((c) => ({
    url: `${siteConfig.url}/categories/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const brandEntries: MetadataRoute.Sitemap = BRANDS.map((b) => ({
    url: `${siteConfig.url}/brands/${b.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((p) => ({
    url: `${siteConfig.url}/blog/${p.slug}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const helpEntries: MetadataRoute.Sitemap = HELP_ARTICLES.map((a) => ({
    url: `${siteConfig.url}/help/${a.slug}`,
    lastModified: new Date(a.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [
    ...staticEntries,
    ...productEntries,
    ...categoryEntries,
    ...brandEntries,
    ...blogEntries,
    ...helpEntries,
  ];
}