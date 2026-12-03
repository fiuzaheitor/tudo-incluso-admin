import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button/Button";
import { formatNumber } from "@/utils/format";
import styles from "./Pagination.module.scss";

export default function Pagination({
  page,
  pageSize,
  total,
  onChange,
}: {
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
}) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (total === 0) return null;
  return (
    <nav aria-label="Paginação" className={styles.pagination}>
      <p className={styles.summary}>
        <span>{formatNumber(Math.min((page - 1) * pageSize + 1, total))}</span> a{" "}
        <span>{formatNumber(Math.min(page * pageSize, total))}</span> de <span>{formatNumber(total)}</span>
      </p>
      <div className={styles.controls}>
        <Button disabled={page <= 1} onClick={() => onChange(page - 1)}>
          <ChevronLeft aria-hidden />
          Anterior
        </Button>
        <span className={styles.page}>
          {page}/{pages}
        </span>
        <Button disabled={page >= pages} onClick={() => onChange(page + 1)}>
          Próxima
          <ChevronRight aria-hidden />
        </Button>
      </div>
    </nav>
  );
}
