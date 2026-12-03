import type { InputHTMLAttributes } from "react";
import { cx } from "@/utils/classNames";
import styles from "./Input.module.scss";

export default function Input({ mono, className, ...props }: InputHTMLAttributes<HTMLInputElement> & { mono?: boolean }) {
  return <input className={cx(styles.input, mono && styles.mono, className)} {...props} />;
}
