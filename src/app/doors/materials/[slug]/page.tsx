import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { materials, materialSlugs } from "@/data/materials";
import { MaterialPageContent } from "./MaterialPageContent";

export function generateStaticParams() {
  return materialSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const material = materials[params.slug];
  if (!material) return {};

  return {
    title: material.title,
    description: material.metaDescription,
  };
}

export default function MaterialPage({
  params,
}: {
  params: { slug: string };
}) {
  const material = materials[params.slug];
  if (!material) notFound();

  return <MaterialPageContent material={material} />;
}
