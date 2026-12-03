import { CircleAlert, CircleCheck, X } from "lucide-react";
import styles from "./Toaster.module.scss";

export type ToastTone = "success" | "error";
export type ToastItem = { id: number; message: string; tone: ToastTone };

export default function Toaster({ toasts, onDismiss }: { toasts: ToastItem[]; onDismiss: (id: number) => void }) {
  return (
    <div aria-live="polite" className={styles.region}>
      {toasts.map((toast) => (
        <div key={toast.id} className={styles.toast}>
          {toast.tone === "success" ? (
            <CircleCheck className={styles.success} aria-hidden />
          ) : (
            <CircleAlert className={styles.error} aria-hidden />
          )}
          <p className={styles.message}>{toast.message}</p>
          <button type="button" onClick={() => onDismiss(toast.id)} className={styles.close} aria-label="Fechar aviso">
            <X />
          </button>
        </div>
      ))}
    </div>
  );
}
