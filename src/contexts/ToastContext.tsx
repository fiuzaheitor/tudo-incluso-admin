"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import Toaster, { type ToastItem, type ToastTone } from "@/components/ui/Toaster/Toaster";

type ShowToast = (message: string, tone?: ToastTone) => void;

const ToastContext = createContext<ShowToast>(() => {});

let nextId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: number) => setToasts((list) => list.filter((toast) => toast.id !== id)), []);

  const show = useCallback<ShowToast>(
    (message, tone = "success") => {
      const id = ++nextId;
      setToasts((list) => [...list, { id, message, tone }]);
      setTimeout(() => dismiss(id), 5000);
    },
    [dismiss],
  );

  return (
    <ToastContext value={show}>
      {children}
      <Toaster toasts={toasts} onDismiss={dismiss} />
    </ToastContext>
  );
}

export const useToast = () => useContext(ToastContext);
