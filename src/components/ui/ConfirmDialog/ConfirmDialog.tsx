"use client";

import { useState } from "react";
import Button from "@/components/ui/Button/Button";
import Dialog from "@/components/ui/Dialog/Dialog";
import FormError from "@/components/ui/FormError/FormError";
import styles from "./ConfirmDialog.module.scss";

export default function ConfirmDialog({
  open,
  onClose,
  title,
  description,
  confirmLabel,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => Promise<void>;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  function close() {
    setPending(false);
    setError("");
    onClose();
  }

  async function confirm() {
    setPending(true);
    setError("");
    try {
      await onConfirm();
      close();
    } catch (e) {
      setError((e as Error).message);
      setPending(false);
    }
  }

  return (
    <Dialog open={open} onClose={close} title={title} description={description} alert>
      <div className={styles.actions}>
        <FormError message={error} />
        <div className={styles.buttons}>
          <Button onClick={close}>Cancelar</Button>
          <Button variant="danger" onClick={confirm} disabled={pending}>
            {pending ? "Excluindo…" : confirmLabel}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
