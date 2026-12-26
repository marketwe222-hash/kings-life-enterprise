import type { Metadata } from "next";
import { getBanner } from "@/lib/banners";
import { getGallery } from "@/lib/gallery";
import { FarmView } from "./farm-view";

export const metadata: Metadata = {
  title: "Our Farm | Kings Life SARL",
  description: "The story, the land and the people of Kings Life SARL in Yaoundé, Cameroon.",
};

// Saved copy, refreshed at once when an admin changes a photo
export const revalidate = 300;

export default async function FarmPage() {
  const [banner, photos] = await Promise.all([getBanner("farm"), getGallery()]);
  return <FarmView banner={banner} photos={photos} />;
}
