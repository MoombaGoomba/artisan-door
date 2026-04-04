import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { openerBrands, openerBrandSlugs } from "@/data/openers";
import { OpenerBrandContent } from "./OpenerBrandContent";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return openerBrandSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const brand = openerBrands[slug];
  if (!brand) return {};
  return {
    title: brand.title,
    description: brand.metaDescription,
  };
}

export default async function OpenerBrandPage({ params }: Props) {
  const { slug } = await params;
  const brand = openerBrands[slug];
  if (!brand) notFound();
  return <OpenerBrandContent brand={brand} />;
}
