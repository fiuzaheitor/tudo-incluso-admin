import type { Stats } from "@/types/api";
import { formatMoney, formatNumber } from "@/utils/format";
import styles from "./KpiList.module.scss";

export default function KpiList({ stats }: { stats: Stats }) {
  const kpis = [
    { label: "Faturamento", value: formatMoney(stats.revenue), hint: "Sem pedidos cancelados" },
    { label: "Pedidos", value: formatNumber(stats.ordersCount) },
    { label: "Ticket médio", value: formatMoney(stats.averageTicket) },
    { label: "Clientes", value: formatNumber(stats.customersCount) },
    { label: "Itens no catálogo", value: formatNumber(stats.itemsCount) },
  ];

  return (
    <dl className={styles.list}>
      {kpis.map((kpi) => (
        <div key={kpi.label} className={styles.kpi}>
          <dt className={styles.label}>{kpi.label}</dt>
          <dd className={styles.value}>{kpi.value}</dd>
          {kpi.hint && <dd className={styles.hint}>{kpi.hint}</dd>}
        </div>
      ))}
    </dl>
  );
}
