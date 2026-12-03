import Link from "next/link";
import EmptyState from "@/components/ui/EmptyState/EmptyState";
import StatusBadge from "@/components/ui/StatusBadge/StatusBadge";
import type { Stats } from "@/types/api";
import { formatDateTime, formatMoney } from "@/utils/format";
import styles from "./RecentOrders.module.scss";

export default function RecentOrders({ orders }: { orders: Stats["recentOrders"] }) {
  if (orders.length === 0) return <EmptyState title="Nenhum pedido ainda" description="Os pedidos feitos na loja aparecem aqui." />;
  return (
    <div className={styles.scroll}>
      <table className={styles.table}>
        <caption className="srOnly">Pedidos mais recentes</caption>
        <thead>
          <tr>
            <th scope="col">Pedido</th>
            <th scope="col">Cliente</th>
            <th scope="col">Data</th>
            <th scope="col">Status</th>
            <th scope="col" className={styles.right}>
              Total
            </th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td className={styles.nowrap}>
                <Link href={`/pedidos/${order.id}`} className={styles.code}>
                  {order.code}
                </Link>
              </td>
              <td className={styles.customer}>{order.customer?.name ?? "Cliente removido"}</td>
              <td className={`${styles.nowrap} ${styles.muted}`}>{formatDateTime(order.createdAt)}</td>
              <td>
                <StatusBadge status={order.status} />
              </td>
              <td className={`${styles.right} ${styles.mono} ${styles.nowrap}`}>{formatMoney(order.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
