import type { Metadata } from "next";
import BannerList from "@/components/banners/BannerList/BannerList";

export const metadata: Metadata = { title: "Banners" };

export default function Page() {
  return <BannerList />;
}
