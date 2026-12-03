"use client";

import { X } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import Sidebar from "@/components/layout/Sidebar/Sidebar";
import Button from "@/components/ui/Button/Button";
import styles from "./MobileDrawer.module.scss";

export default function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, [open]);

  return (
    <dialog ref={ref} onClose={onClose} aria-label="Menu" className={styles.drawer}>
      {open && (
        <div className={styles.content}>
          <Sidebar collapsed={false} onNavigate={onClose} />
          <Button variant="icon" onClick={onClose} className={styles.close} aria-label="Fechar menu">
            <X />
          </Button>
        </div>
      )}
    </dialog>
  );
}
