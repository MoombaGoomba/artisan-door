import type { Metadata } from "next";
import { ContactContent } from "./ContactContent";

export const metadata: Metadata = {
  title: "Free Garage Door Quote | Same Day Response | Artisan Door Co.",
  description:
    "Request a free garage door quote from Artisan Door Co. Same-day response, 1-hour callback. Serving Mason, Montgomery, Indian Hill, and Greater Cincinnati.",
};

export default function ContactPage() {
  return <ContactContent />;
}
