"use client";

import { X } from "lucide-react";
import { useId, useLayoutEffect, useRef, type ReactNode } from "react";
import Button from "@/components/ui/Button/Button";
import styles from "./Dialog.module.scss";

export default function Dialog({
  open,
  onClose,
  title,
  description,
  alert,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  alert?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      role={alert ? "alertdialog" : undefined}
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-desc` : undefined}
      onClose={onClose}
      className={styles.dialog}
    >
      {open && (
        <div className={styles.content}>
          <h2 id={`${id}-title`} className={styles.title}>
            {title}
          </h2>
          {description && (
            <p id={`${id}-desc`} className={styles.description}>
              {description}
            </p>
          )}
          <div className={styles.body}>{children}</div>
          {/* fica depois do conteúdo para o showModal() focar o primeiro campo */}
          <Button variant="icon" onClick={onClose} className={styles.close} aria-label="Fechar">
            <X />
          </Button>
        </div>
      )}
    </dialog>
  );
}
