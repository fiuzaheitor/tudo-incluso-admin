import type { Metadata } from "next";
import { Suspense } from "react";
import ItemList from "@/components/items/ItemList/ItemList";

export const metadata: Metadata = { title: "Itens" };

export default function Page() {
  return (
    <Suspense>
      <ItemList />
    </Suspense>
  );
}
