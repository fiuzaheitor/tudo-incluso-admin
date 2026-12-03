import { Inbox } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./EmptyState.module.scss";

export default function EmptyState({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return (
    <div className={styles.state}>
      <Inbox className={styles.icon} aria-hidden />
      <div>
        <p className={styles.title}>{title}</p>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {children}
    </div>
  );
}
