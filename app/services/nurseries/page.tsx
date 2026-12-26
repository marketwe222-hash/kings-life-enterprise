import type { Metadata } from "next";
import { getBanner } from "@/lib/banners";
import { NurseriesView } from "./nurseries-view";

export const metadata: Metadata = {
  title: "Nurseries | Kings Life SARL",
  description:
    "Fruit trees, ornamental plants and seedlings from Kings Life SARL in Yaoundé, Cameroon.",
};

// Saved copy, refreshed at once when an admin changes the banner
export const revalidate = 300;

export default async function NurseriesPage() {
  return <NurseriesView banner={await getBanner("nurseries")} />;
}
