import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { openerTypes, openerTypeSlugs } from "@/data/openers";
import { OpenerTypeContent } from "./OpenerTypeContent";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return openerTypeSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const type = openerTypes[slug];
  if (!type) return {};
  return {
    title: type.title,
    description: type.metaDescription,
  };
}

export default async function OpenerTypePage({ params }: Props) {
  const { slug } = await params;
  const type = openerTypes[slug];
  if (!type) notFound();
  return <OpenerTypeContent type={type} />;
}
