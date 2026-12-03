import Link from "next/link";
import type { Stats } from "@/types/api";
import { formatNumber } from "@/utils/format";
import { orderStatuses, statusLabels } from "@/utils/labels";
import styles from "./OrdersByStatus.module.scss";

export default function OrdersByStatus({ data }: { data: Stats["ordersByStatus"] }) {
  const rows = orderStatuses.map((status) => ({ status, count: data.find((entry) => entry.status === status)?.count ?? 0 }));
  const max = Math.max(1, ...rows.map((row) => row.count));

  return (
    <ul className={styles.list}>
      {rows.map((row) => (
        <li key={row.status} className={styles.row}>
          <div className={styles.header}>
            <Link href={`/pedidos?status=${row.status}`} className={styles.link}>
              {statusLabels[row.status]}
            </Link>
            <span className={styles.count}>{formatNumber(row.count)}</span>
          </div>
          <div className={styles.track} aria-hidden>
            <div className={styles.bar} data-status={row.status} style={{ width: `${(row.count / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
