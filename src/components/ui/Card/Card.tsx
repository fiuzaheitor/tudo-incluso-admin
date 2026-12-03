import type { ReactNode } from "react";
import { cx } from "@/utils/classNames";
import styles from "./Card.module.scss";

export default function Card({
  title,
  description,
  action,
  flush,
  className,
  children,
}: {
  title?: string;
  description?: string;
  action?: ReactNode;
  flush?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={cx(styles.card, className)}>
      {title && (
        <header className={styles.header}>
          <div>
            <h2 className={styles.title}>{title}</h2>
            {description && <p className={styles.description}>{description}</p>}
          </div>
          {action}
        </header>
      )}
      <div className={flush ? undefined : styles.body}>{children}</div>
    </section>
  );
}
