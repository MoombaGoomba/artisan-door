import { Metadata } from "next";
import { notFound } from "next/navigation";
import { serviceAreas, serviceAreaSlugs } from "@/data/service-areas";
import ServiceAreaContent from "./ServiceAreaContent";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return serviceAreaSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = serviceAreas[slug];
  if (!area) return {};
  return {
    title: area.title,
    description: area.metaDescription,
  };
}

export default async function ServiceAreaPage({ params }: Props) {
  const { slug } = await params;
  const area = serviceAreas[slug];
  if (!area) notFound();

  return <ServiceAreaContent area={area} />;
}
