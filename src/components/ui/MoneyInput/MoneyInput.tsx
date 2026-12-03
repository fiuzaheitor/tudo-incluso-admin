import type { FieldControlProps } from "@/components/ui/Field/Field";
import styles from "./MoneyInput.module.scss";

export default function MoneyInput({
  value,
  onChange,
  ...props
}: FieldControlProps & { name: string; value: string; onChange: (value: string) => void }) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.prefix} aria-hidden>
        R$
      </span>
      <input
        {...props}
        type="number"
        min={0}
        step={0.01}
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={styles.input}
      />
    </div>
  );
}
