import type { Metadata } from "next";
import CategoryList from "@/components/categories/CategoryList/CategoryList";

export const metadata: Metadata = { title: "Categorias" };

export default function Page() {
  return <CategoryList />;
}
