import type { Metadata } from "next";
import ItemEditor from "@/components/items/ItemEditor/ItemEditor";

export const metadata: Metadata = { title: "Novo item" };

export default function Page() {
  return <ItemEditor />;
}
