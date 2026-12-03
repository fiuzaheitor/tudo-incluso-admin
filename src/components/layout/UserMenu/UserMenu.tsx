"use client";

import { ChevronDown, LogOut } from "lucide-react";
import { useId, useRef } from "react";
import { useToast } from "@/contexts/ToastContext";
import { clearSession } from "@/services/session";
import type { Session } from "@/types/api";
import styles from "./UserMenu.module.scss";

export default function UserMenu({ session }: { session: Session | null | undefined }) {
  const id = useId();
  const menuRef = useRef<HTMLDivElement>(null);
  const toast = useToast();
  const user = session?.user;
  const initials = user?.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  function logout() {
    menuRef.current?.hidePopover();
    clearSession();
    toast("Você saiu do painel.");
  }

  return (
    <>
      <button type="button" popoverTarget={id} aria-label="Menu da conta" className={styles.trigger}>
        <span className={styles.avatar}>{initials}</span>
        <span className={styles.name}>{user?.name}</span>
        <ChevronDown className={styles.chevron} aria-hidden />
      </button>
      <div id={id} ref={menuRef} popover="auto" className={styles.menu}>
        <div className={styles.account}>
          <p className={styles.accountName}>{user?.name}</p>
          <p className={styles.accountEmail}>{user?.email}</p>
        </div>
        <hr className={styles.divider} />
        <button type="button" onClick={logout} className={styles.logout}>
          <LogOut aria-hidden />
          Sair
        </button>
      </div>
    </>
  );
}
