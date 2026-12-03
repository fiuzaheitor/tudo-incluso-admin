import Link from "next/link";
import { Suspense } from "react";
import CurrentPathname from "@/components/layout/CurrentPathname/CurrentPathname";
import Logo from "@/components/layout/Logo/Logo";
import SidebarNav from "@/components/layout/SidebarNav/SidebarNav";
import styles from "./Sidebar.module.scss";

export default function Sidebar({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  return (
    <div className={styles.sidebar}>
      <Link href="/" onClick={onNavigate} aria-label="Tudo Incluso Store Admin, visão geral" className={styles.home}>
        <Logo compact={collapsed} />
      </Link>
      <Suspense fallback={<SidebarNav pathname="" collapsed={collapsed} />}>
        <CurrentPathname>
          {(pathname) => <SidebarNav pathname={pathname} collapsed={collapsed} onNavigate={onNavigate} />}
        </CurrentPathname>
      </Suspense>
    </div>
  );
}
