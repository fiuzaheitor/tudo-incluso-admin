import type { Metadata } from "next";
import { Suspense } from "react";
import CustomerList from "@/components/customers/CustomerList/CustomerList";

export const metadata: Metadata = { title: "Clientes" };

export default function Page() {
  return (
    <Suspense>
      <CustomerList />
    </Suspense>
  );
}
