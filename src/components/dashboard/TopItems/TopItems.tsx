import Link from "next/link";
import EmptyState from "@/components/ui/EmptyState/EmptyState";
import type { Stats } from "@/types/api";
import { formatMoney, formatNumber } from "@/utils/format";
import styles from "./TopItems.module.scss";

export default function TopItems({ items }: { items: Stats["topItems"] }) {
  if (items.length === 0) return <EmptyState title="Nenhuma venda ainda" description="Os itens mais vendidos aparecem aqui." />;
  return (
    <ol className={styles.list}>
      {items.map((item, i) => (
        <li key={`${item.itemId}-${item.name}`} className={styles.item}>
          <span className={styles.rank}>{i + 1}</span>
          <div className={styles.info}>
            {item.itemId ? (
              <Link href={`/itens/${item.itemId}`} title={item.name} className={styles.name}>
                {item.name}
              </Link>
            ) : (
              <span title={item.name} className={styles.name}>
                {item.name}
              </span>
            )}
            <span className={styles.quantity}>
              {formatNumber(item.quantity)} {item.quantity === 1 ? "unidade" : "unidades"}
            </span>
          </div>
          <span className={styles.revenue}>{formatMoney(item.revenue)}</span>
        </li>
      ))}
    </ol>
  );
}
