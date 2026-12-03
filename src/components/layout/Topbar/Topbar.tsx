import { ExternalLink, Menu, PanelLeft } from "lucide-react";
import { Suspense } from "react";
import Breadcrumbs from "@/components/layout/Breadcrumbs/Breadcrumbs";
import CurrentPathname from "@/components/layout/CurrentPathname/CurrentPathname";
import UserMenu from "@/components/layout/UserMenu/UserMenu";
import Button from "@/components/ui/Button/Button";
import type { Session } from "@/types/api";
import { STORE_URL } from "@/utils/store";
import styles from "./Topbar.module.scss";

export default function Topbar({
  session,
  collapsed,
  onToggleCollapsed,
  onOpenMenu,
}: {
  session: Session | null | undefined;
  collapsed: boolean;
  onToggleCollapsed: () => void;
  onOpenMenu: () => void;
}) {
  return (
    <header className={styles.topbar}>
      <Button variant="icon" className={styles.menuButton} onClick={onOpenMenu} aria-label="Abrir menu">
        <Menu />
      </Button>
      <Button
        variant="icon"
        className={styles.collapseButton}
        onClick={onToggleCollapsed}
        aria-label={collapsed ? "Expandir menu lateral" : "Recolher menu lateral"}
        aria-expanded={!collapsed}
      >
        <PanelLeft />
      </Button>
      <span className={styles.separator} aria-hidden />
      <Suspense fallback={null}>
        <CurrentPathname>{(pathname) => <Breadcrumbs pathname={pathname} />}</CurrentPathname>
      </Suspense>
      <div className={styles.actions}>
        <Button variant="ghost" href={STORE_URL} target="_blank" rel="noreferrer">
          <ExternalLink aria-hidden />
          <span className={styles.storeLabel}>Ver loja</span>
          <span className="srOnly"> (abre em nova aba)</span>
        </Button>
        <UserMenu session={session} />
      </div>
    </header>
  );
}
