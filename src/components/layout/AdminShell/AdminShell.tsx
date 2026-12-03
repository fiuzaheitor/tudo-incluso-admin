"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import MobileDrawer from "@/components/layout/MobileDrawer/MobileDrawer";
import Sidebar from "@/components/layout/Sidebar/Sidebar";
import Topbar from "@/components/layout/Topbar/Topbar";
import { useSession } from "@/hooks/useSession";
import { cx } from "@/utils/classNames";
import styles from "./AdminShell.module.scss";

export default function AdminShell({ children }: { children: ReactNode }) {
  const session = useSession();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (session === null) router.replace("/login");
  }, [session, router]);

  return (
    <div className={styles.shell}>
      <a href="#conteudo" className={styles.skipLink}>
        Pular para o conteúdo
      </a>

      <aside className={cx(styles.aside, collapsed && styles.collapsed)}>
        <Sidebar collapsed={collapsed} />
      </aside>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <div className={styles.column}>
        <div className={styles.panel}>
          <Topbar
            session={session}
            collapsed={collapsed}
            onToggleCollapsed={() => setCollapsed((value) => !value)}
            onOpenMenu={() => setDrawerOpen(true)}
          />
          <main id="conteudo" className={styles.main}>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
