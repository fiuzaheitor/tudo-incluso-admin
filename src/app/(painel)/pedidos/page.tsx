import type { Metadata } from "next";
import { Suspense } from "react";
import OrderList from "@/components/orders/OrderList/OrderList";

export const metadata: Metadata = { title: "Pedidos" };

export default function Page() {
  return (
    <Suspense>
      <OrderList />
    </Suspense>
  );
}
