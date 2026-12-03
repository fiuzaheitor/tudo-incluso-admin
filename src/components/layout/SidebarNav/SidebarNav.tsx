import Link from "next/link";
import PendingBadge from "@/components/layout/PendingBadge/PendingBadge";
import { isActivePath, navGroups } from "@/utils/navigation";
import styles from "./SidebarNav.module.scss";

export default function SidebarNav({
  pathname,
  collapsed,
  onNavigate,
}: {
  pathname: string;
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label="Menu principal" className={styles.nav}>
      {navGroups.map((group) => (
        <div key={group.label ?? "inicio"} className={styles.group}>
          {group.label && (collapsed ? <hr className={styles.divider} /> : <p className={styles.groupLabel}>{group.label}</p>)}
          {group.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
              className={styles.link}
            >
              <item.icon className={styles.icon} aria-hidden />
              <span className={collapsed ? styles.tooltip : styles.label}>{item.label}</span>
              {item.href === "/pedidos" && <PendingBadge key={pathname} collapsed={collapsed} />}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}
