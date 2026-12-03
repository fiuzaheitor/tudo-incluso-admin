"use client";

import { useEffect } from "react";
import { useApi } from "@/hooks/useApi";
import { useSession } from "@/hooks/useSession";
import { ORDERS_CHANGED } from "@/services/orders";
import type { Order, Paged } from "@/types/api";
import styles from "./PendingBadge.module.scss";

export default function PendingBadge({ collapsed }: { collapsed: boolean }) {
  const session = useSession();
  const { data, reload } = useApi<Paged<Order>>(session ? "/api/admin/orders?status=received&pageSize=1" : null);

  useEffect(() => {
    window.addEventListener(ORDERS_CHANGED, reload);
    return () => window.removeEventListener(ORDERS_CHANGED, reload);
  }, [reload]);

  if (!data?.total) return null;
  return (
    <span className={collapsed ? styles.dot : styles.badge}>
      {data.total}
      <span className="srOnly"> {data.total === 1 ? "pedido recebido" : "pedidos recebidos"}</span>
    </span>
  );
}
