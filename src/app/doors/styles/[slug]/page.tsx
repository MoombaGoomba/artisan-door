import { Metadata } from "next";
import { notFound } from "next/navigation";
import { styles, styleSlugs } from "@/data/styles";
import StylePageContent from "./StylePageContent";

export function generateStaticParams() {
  return styleSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const style = styles[params.slug];
  if (!style) return {};

  return {
    title: style.title,
    description: style.metaDescription,
  };
}

export default function StylePage({ params }: { params: { slug: string } }) {
  const style = styles[params.slug];
  if (!style) notFound();

  return <StylePageContent style={style} />;
}
