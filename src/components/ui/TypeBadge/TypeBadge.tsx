import { CalendarClock, Package, Wrench } from "lucide-react";
import type { ItemType } from "@/types/api";
import { typeLabels } from "@/utils/labels";
import styles from "./TypeBadge.module.scss";

const icons = { product: Package, service: Wrench, rental: CalendarClock };

export default function TypeBadge({ type }: { type: ItemType }) {
  const Icon = icons[type];
  return (
    <span className={styles.badge} data-type={type}>
      <Icon aria-hidden />
      {typeLabels[type]}
    </span>
  );
}
