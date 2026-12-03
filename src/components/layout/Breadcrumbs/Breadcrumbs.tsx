import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { sectionLabels } from "@/utils/navigation";
import styles from "./Breadcrumbs.module.scss";

export default function Breadcrumbs({ pathname }: { pathname: string }) {
  const [section, sub] = pathname.split("/").filter(Boolean);
  const base = section ? `/${section}` : "/";
  const crumbs = [{ href: base, label: sectionLabels[base] ?? "Painel" }];
  if (sub) {
    crumbs.push({ href: pathname, label: sub === "novo" ? "Novo item" : section === "pedidos" ? "Detalhes do pedido" : "Editar item" });
  }

  return (
    <nav aria-label="Trilha de navegação" className={styles.breadcrumbs}>
      <ol className={styles.list}>
        {crumbs.map((crumb, i) => (
          <li key={crumb.href} className={styles.item}>
            {i > 0 && <ChevronRight className={styles.separator} aria-hidden />}
            {i === crumbs.length - 1 ? (
              <span aria-current="page" className={styles.current}>
                {crumb.label}
              </span>
            ) : (
              <Link href={crumb.href} className={styles.link}>
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
