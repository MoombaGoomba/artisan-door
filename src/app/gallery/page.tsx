import type { Metadata } from "next";
import { GalleryContent } from "./GalleryContent";

export const metadata: Metadata = {
  title: "Garage Door Gallery | Artisan Door Co. Cincinnati",
  description:
    "Browse our gallery of premium garage door installations across Mason, Montgomery, Indian Hill, and Greater Cincinnati. Every door photographed.",
};

export default function GalleryPage() {
  return <GalleryContent />;
}
