import { cx } from "@/utils/classNames";
import styles from "./Switch.module.scss";

export default function Switch({
  label,
  hint,
  hideLabel,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  hint?: string;
  hideLabel?: boolean;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className={cx(styles.switch, !hideLabel && styles.spread)}>
      <span className={hideLabel ? "srOnly" : undefined}>
        <span className={styles.label}>{label}</span>
        {hint && <span className={styles.hint}>{hint}</span>}
      </span>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className={styles.control}
      />
    </label>
  );
}
