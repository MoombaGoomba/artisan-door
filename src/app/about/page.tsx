import type { Metadata } from "next";
import { AboutContent } from "./AboutContent";

export const metadata: Metadata = {
  title: "About Artisan Door Co. | Father & Son Garage Door Company | Morrow, Ohio",
  description:
    "Meet Jake and John Sanford — the father and son team behind Artisan Door Co. Based in Morrow, Ohio, serving the Greater Cincinnati market with premium garage door service.",
};

export default function AboutPage() {
  return <AboutContent />;
}
