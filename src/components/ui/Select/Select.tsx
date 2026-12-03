import type { SelectHTMLAttributes } from "react";
import styles from "./Select.module.scss";

export default function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={styles.select} {...props} />;
}
