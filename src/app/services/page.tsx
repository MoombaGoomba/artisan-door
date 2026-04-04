import type { Metadata } from "next";
import { ServicesContent } from "./ServicesContent";

export const metadata: Metadata = {
  title: "Garage Door Installation & Repair | Artisan Door Co. | Greater Cincinnati",
  description:
    "New door installs, spring repair, opener upgrades, and annual tune-ups. Residential and commercial. Free quote same day. Serving Cincinnati's northern suburbs.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
