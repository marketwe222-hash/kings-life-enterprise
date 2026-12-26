import type { Metadata } from "next";
import { getBanner } from "@/lib/banners";
import { PlantationsView } from "./plantations-view";

export const metadata: Metadata = {
  title: "Plantations | Kings Life SARL",
  description:
    "Plantain, cassava, maize, cocoa, palm oil and vegetables from Kings Life SARL in Yaoundé, Cameroon.",
};

// Saved copy, refreshed at once when an admin changes the banner
export const revalidate = 300;

export default async function PlantationsPage() {
  return <PlantationsView banner={await getBanner("plantations")} />;
}
