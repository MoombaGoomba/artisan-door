import type { Metadata } from "next";
import { DoorsContent } from "./DoorsContent";

export const metadata: Metadata = {
  title: "Garage Door Styles & Brands | Artisan Door Co. Cincinnati",
  description:
    "Browse carriage house, raised panel, contemporary, and full-view glass garage doors from Invicta, CHI, Clopay, and Amarr. Serving Mason, Montgomery, and Greater Cincinnati.",
};

export default function DoorsPage() {
  return <DoorsContent />;
}
