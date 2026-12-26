import type { Metadata } from "next";
import { getGallery } from "@/lib/gallery";
import { FarmView } from "./farm-view";

export const metadata: Metadata = {
  title: "Our Farm | Kings Life SARL",
  description: "The story, the land and the people of Kings Life SARL in Yaoundé, Cameroon.",
};

// Saved copy, refreshed at once when an admin changes the gallery
export const revalidate = 300;

export default async function FarmPage() {
  return <FarmView photos={await getGallery()} />;
}
