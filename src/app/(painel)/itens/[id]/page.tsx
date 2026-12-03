import type { Metadata } from "next";
import { Suspense } from "react";
import ItemEditor from "@/components/items/ItemEditor/ItemEditor";

export const metadata: Metadata = { title: "Editar item" };

export default function Page() {
  return (
    <Suspense>
      <ItemEditor />
    </Suspense>
  );
}
