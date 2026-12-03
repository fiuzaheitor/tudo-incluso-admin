import { CircleCheck, CircleX, Inbox, LoaderCircle, Truck } from "lucide-react";
import type { OrderStatus } from "@/types/api";
import { statusLabels } from "@/utils/labels";
import styles from "./StatusBadge.module.scss";

const icons = { received: Inbox, processing: LoaderCircle, shipped: Truck, completed: CircleCheck, canceled: CircleX };

export default function StatusBadge({ status }: { status: OrderStatus }) {
  const Icon = icons[status];
  return (
    <span className={styles.badge} data-status={status}>
      <Icon aria-hidden />
      {statusLabels[status]}
    </span>
  );
}
