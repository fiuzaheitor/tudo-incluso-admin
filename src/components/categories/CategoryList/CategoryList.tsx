"use client";

import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import CategoryForm from "@/components/categories/CategoryForm/CategoryForm";
import CategoryIcon from "@/components/categories/CategoryIcon/CategoryIcon";
import Button from "@/components/ui/Button/Button";
import ConfirmDialog from "@/components/ui/ConfirmDialog/ConfirmDialog";
import Dialog from "@/components/ui/Dialog/Dialog";
import EmptyState from "@/components/ui/EmptyState/EmptyState";
import ErrorState from "@/components/ui/ErrorState/ErrorState";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import TypeBadge from "@/components/ui/TypeBadge/TypeBadge";
import { useToast } from "@/contexts/ToastContext";
import { useApi } from "@/hooks/useApi";
import { api } from "@/services/api";
import type { Category } from "@/types/api";
import { cx } from "@/utils/classNames";
import { formatNumber } from "@/utils/format";
import { itemTypes } from "@/utils/labels";
import styles from "./CategoryList.module.scss";

export default function CategoryList() {
  const { data, error, loading, reload } = useApi<Category[]>("/api/admin/categories");
  const [editing, setEditing] = useState<Category | "new" | null>(null);
  const [deleting, setDeleting] = useState<Category | null>(null);
  const toast = useToast();
  const categories = data?.toSorted(
    (a, b) => itemTypes.indexOf(a.type) - itemTypes.indexOf(b.type) || a.name.localeCompare(b.name, "pt-BR"),
  );

  async function remove(category: Category) {
    await api(`/api/admin/categories/${category.id}`, "DELETE");
    toast(`Categoria “${category.name}” excluída.`);
    reload();
  }

  return (
    <>
      <PageHeader title="Categorias" description="Organizam os itens da loja em cada linha de negócio.">
        <Button variant="primary" onClick={() => setEditing("new")}>
          <Plus aria-hidden />
          Nova categoria
        </Button>
      </PageHeader>

      <div className={styles.box}>
        {error ? (
          <ErrorState message={error} onRetry={reload} />
        ) : !categories ? (
          <Skeleton />
        ) : categories.length === 0 ? (
          <EmptyState title="Nenhuma categoria cadastrada" description="Crie categorias para organizar produtos, serviços e locações.">
            <Button variant="primary" onClick={() => setEditing("new")}>
              <Plus aria-hidden />
              Nova categoria
            </Button>
          </EmptyState>
        ) : (
          <div aria-busy={loading} className={cx(styles.scroll, loading && styles.busy)}>
            <table className={styles.table}>
              <caption className="srOnly">Categorias</caption>
              <thead>
                <tr>
                  <th scope="col">
                    <span className="srOnly">Ícone</span>
                  </th>
                  <th scope="col">Nome</th>
                  <th scope="col">Tipo</th>
                  <th scope="col">Ícone do Lucide</th>
                  <th scope="col" className={styles.right}>
                    Itens
                  </th>
                  <th scope="col">
                    <span className="srOnly">Ações</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id}>
                    <td className={styles.iconCell}>
                      <span className={styles.iconBox}>
                        <CategoryIcon name={category.icon} />
                      </span>
                    </td>
                    <td className={styles.nameCell}>
                      <span className={styles.name}>{category.name}</span>
                      <span className={styles.slug}>{category.slug}</span>
                    </td>
                    <td>
                      <TypeBadge type={category.type} />
                    </td>
                    <td className={styles.iconName}>{category.icon}</td>
                    <td className={cx(styles.right, styles.mono)}>{formatNumber(category.itemCount)}</td>
                    <td className={styles.nowrap}>
                      <div className={styles.actions}>
                        <Button variant="icon" aria-label={`Editar ${category.name}`} onClick={() => setEditing(category)}>
                          <Pencil />
                        </Button>
                        <Button variant="iconDanger" aria-label={`Excluir ${category.name}`} onClick={() => setDeleting(category)}>
                          <Trash2 />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Dialog open={editing !== null} onClose={() => setEditing(null)} title={editing === "new" ? "Nova categoria" : "Editar categoria"}>
        <CategoryForm
          category={editing === "new" || editing === null ? undefined : editing}
          onCancel={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            reload();
          }}
        />
      </Dialog>

      <ConfirmDialog
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        title="Excluir categoria?"
        description={
          deleting
            ? deleting.itemCount > 0
              ? `“${deleting.name}” tem ${deleting.itemCount} ${deleting.itemCount === 1 ? "item" : "itens"} e só pode ser excluída depois que eles forem movidos para outra categoria ou excluídos.`
              : `“${deleting.name}” sai da loja. Esta ação não pode ser desfeita.`
            : ""
        }
        confirmLabel="Excluir categoria"
        onConfirm={() => remove(deleting!)}
      />
    </>
  );
}
