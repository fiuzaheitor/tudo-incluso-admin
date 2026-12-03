import type { Stats } from "@/types/api";
import { formatMoney, formatPercent } from "@/utils/format";
import { itemTypes, typePluralLabels } from "@/utils/labels";
import styles from "./RevenueByType.module.scss";

export default function RevenueByType({ data }: { data: Stats["revenueByType"] }) {
  const rows = itemTypes.map((type) => ({ type, total: data.find((entry) => entry.type === type)?.total ?? 0 }));
  const sum = rows.reduce((total, row) => total + row.total, 0);

  return (
    <div className={styles.revenue}>
      <div className={styles.ribbon} aria-hidden>
        {sum > 0 &&
          rows.map(
            (row) =>
              row.total > 0 && (
                <span key={row.type} data-type={row.type} style={{ width: `${(row.total / sum) * 100}%`, minWidth: 6 }} />
              ),
          )}
      </div>
      <ul className={styles.list}>
        {rows.map((row) => (
          <li key={row.type}>
            <span className={styles.label}>
              <span className={styles.dot} data-type={row.type} aria-hidden />
              {typePluralLabels[row.type]}
            </span>
            <span className={styles.value}>{formatMoney(row.total)}</span>
            <span className={styles.share}>{formatPercent(sum ? row.total / sum : 0)} da receita</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
