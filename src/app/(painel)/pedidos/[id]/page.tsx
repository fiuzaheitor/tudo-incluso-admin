import type { Metadata } from "next";
import { Suspense } from "react";
import OrderDetail from "@/components/orders/OrderDetail/OrderDetail";

export const metadata: Metadata = { title: "Detalhes do pedido" };

export default function Page() {
  return (
    <Suspense>
      <OrderDetail />
    </Suspense>
  );
}
