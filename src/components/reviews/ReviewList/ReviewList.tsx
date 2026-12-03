"use client";

import { ExternalLink, Trash2 } from "lucide-react";
import { useState } from "react";
import Button from "@/components/ui/Button/Button";
import ConfirmDialog from "@/components/ui/ConfirmDialog/ConfirmDialog";
import EmptyState from "@/components/ui/EmptyState/EmptyState";
import ErrorState from "@/components/ui/ErrorState/ErrorState";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Pagination from "@/components/ui/Pagination/Pagination";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import Stars from "@/components/ui/Stars/Stars";
import { useToast } from "@/contexts/ToastContext";
import { useApi } from "@/hooks/useApi";
import { useQuery } from "@/hooks/useQuery";
import { api } from "@/services/api";
import type { AdminReview, Paged } from "@/types/api";
import { cx } from "@/utils/classNames";
import { formatDate } from "@/utils/format";
import { storeItemUrl } from "@/utils/store";
import styles from "./ReviewList.module.scss";

const PAGE_SIZE = 10;

export default function ReviewList() {
  const { page, update, apiQuery } = useQuery();
  const { data, error, loading, reload } = useApi<Paged<AdminReview>>(`/api/admin/reviews?${apiQuery(PAGE_SIZE, [])}`);
  const [deleting, setDeleting] = useState<AdminReview | null>(null);
  const toast = useToast();

  async function remove(review: AdminReview) {
    await api(`/api/admin/reviews/${review.id}`, "DELETE");
    toast(`Avaliação de ${review.userName} excluída.`);
    if (data?.items.length === 1 && page > 1) update({ page: page - 1 });
    else reload();
  }

  return (
    <>
      <PageHeader title="Avaliações" description="O que os clientes escreveram sobre os itens, das mais recentes para as mais antigas." />

      <div className={styles.box}>
        {error ? (
          <ErrorState message={error} onRetry={reload} />
        ) : !data ? (
          <Skeleton />
        ) : data.items.length === 0 ? (
          <EmptyState title="Nenhuma avaliação ainda" description="As avaliações feitas na loja aparecem aqui." />
        ) : (
          <div aria-busy={loading} className={cx(styles.results, loading && styles.busy)}>
            <div className={styles.scroll}>
              <table className={styles.table}>
                <caption className="srOnly">Avaliações dos clientes</caption>
                <thead>
                  <tr>
                    <th scope="col">Item</th>
                    <th scope="col">Cliente</th>
                    <th scope="col">Nota</th>
                    <th scope="col">Comentário</th>
                    <th scope="col">Data</th>
                    <th scope="col">
                      <span className="srOnly">Ações</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((review) => (
                    <tr key={review.id}>
                      <td className={styles.itemCell}>
                        <a href={storeItemUrl(review.itemSlug)} target="_blank" rel="noreferrer" className={styles.itemLink}>
                          <span className={styles.itemName}>{review.itemName}</span>
                          <ExternalLink className={styles.external} aria-hidden />
                          <span className="srOnly"> (abre a página do item na loja em nova aba)</span>
                        </a>
                      </td>
                      <td className={styles.nowrap}>{review.userName}</td>
                      <td>
                        <Stars rating={review.rating} />
                      </td>
                      <td className={styles.commentCell}>
                        <p className={styles.comment}>{review.comment}</p>
                      </td>
                      <td className={cx(styles.nowrap, styles.muted)}>{formatDate(review.createdAt)}</td>
                      <td className={styles.actionCell}>
                        <Button
                          variant="iconDanger"
                          aria-label={`Excluir avaliação de ${review.userName} sobre ${review.itemName}`}
                          onClick={() => setDeleting(review)}
                        >
                          <Trash2 />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination page={data.page} pageSize={data.pageSize} total={data.total} onChange={(next) => update({ page: next })} />
          </div>
        )}
      </div>

      <ConfirmDialog
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        title="Excluir avaliação?"
        description={
          deleting
            ? `A avaliação de ${deleting.userName} sobre “${deleting.itemName}” deixa de aparecer na loja. Esta ação não pode ser desfeita.`
            : ""
        }
        confirmLabel="Excluir avaliação"
        onConfirm={() => remove(deleting!)}
      />
    </>
  );
}
