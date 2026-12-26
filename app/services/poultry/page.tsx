import type { Metadata } from "next";
import { getBanner } from "@/lib/banners";
import { PoultryView } from "./poultry-view";

export const metadata: Metadata = {
  title: "Poultry | Kings Life SARL",
  description:
    "Broilers, layers, turkeys, guinea fowl, eggs and day-old chicks from Kings Life SARL in Yaoundé, Cameroon.",
};

// Saved copy, refreshed at once when an admin changes the banner
export const revalidate = 300;

export default async function PoultryPage() {
  return <PoultryView banner={await getBanner("poultry")} />;
}
