import type { TextareaHTMLAttributes } from "react";
import { cx } from "@/utils/classNames";
import styles from "./TextArea.module.scss";

export default function TextArea({ mono, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { mono?: boolean }) {
  return <textarea className={cx(styles.textarea, mono && styles.mono)} {...props} />;
}
