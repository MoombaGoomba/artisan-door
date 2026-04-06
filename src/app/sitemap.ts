import type { MetadataRoute } from "next";
import { brandSlugs } from "@/data/brands";
import { styleSlugs } from "@/data/styles";
import { materialSlugs } from "@/data/materials";
import { openerBrandSlugs, openerTypeSlugs } from "@/data/openers";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://artisandoorco.com";
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/brands`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/styles`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/materials`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/openers`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/gallery`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
  ];

  const brandPages: MetadataRoute.Sitemap = brandSlugs.map((slug) => ({
    url: `${baseUrl}/brands/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const stylePages: MetadataRoute.Sitemap = styleSlugs.map((slug) => ({
    url: `${baseUrl}/styles/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const materialPages: MetadataRoute.Sitemap = materialSlugs.map((slug) => ({
    url: `${baseUrl}/materials/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const openerBrandPages: MetadataRoute.Sitemap = openerBrandSlugs.map((slug) => ({
    url: `${baseUrl}/openers/brands/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const openerTypePages: MetadataRoute.Sitemap = openerTypeSlugs.map((slug) => ({
    url: `${baseUrl}/openers/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    ...staticPages,
    ...brandPages,
    ...stylePages,
    ...materialPages,
    ...openerBrandPages,
    ...openerTypePages,
  ];
}
