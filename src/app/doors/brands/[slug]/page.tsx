import { Metadata } from "next";
import { notFound } from "next/navigation";
import { brands, brandSlugs } from "@/data/brands";
import BrandPageContent from "./BrandPageContent";

interface BrandPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return brandSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BrandPageProps): Promise<Metadata> {
  const { slug } = await params;
  const brand = brands[slug];
  if (!brand) return {};

  return {
    title: brand.title,
    description: brand.metaDescription,
  };
}

export default async function BrandPage({ params }: BrandPageProps) {
  const { slug } = await params;
  const brand = brands[slug];

  if (!brand) {
    notFound();
  }

  return <BrandPageContent brandData={brand} />;
}
