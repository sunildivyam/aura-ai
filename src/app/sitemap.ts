/*
Important: Configure the production URL later
Once you deploy to Vercel, add this to your production environment variables:
NEXT_PUBLIC_SITE_URL=https://your-real-domain.vercel.app


Replace the example with your actual Vercel deployment URL.

For local development, the sitemap will use http://localhost:3000.

*/

import type { MetadataRoute } from "next";
import { resources } from "@/lib/resources";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/features",
    "/solutions",
    "/pricing",
    "/resources",
    "/faq",
  ];

  const staticPages: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const resourcePages: MetadataRoute.Sitemap = resources.map((resource) => ({
    url: `${baseUrl}/resources/${resource.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: resource.featured ? 0.8 : 0.6,
  }));

  return [...staticPages, ...resourcePages];
}
