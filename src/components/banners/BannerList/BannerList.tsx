"use client";

import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import BannerForm, { toBannerInput } from "@/components/banners/BannerForm/BannerForm";
import Button from "@/components/ui/Button/Button";
import ConfirmDialog from "@/components/ui/ConfirmDialog/ConfirmDialog";
import Dialog from "@/components/ui/Dialog/Dialog";
import EmptyState from "@/components/ui/EmptyState/EmptyState";
import ErrorState from "@/components/ui/ErrorState/ErrorState";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import Switch from "@/components/ui/Switch/Switch";
import Thumb from "@/components/ui/Thumb/Thumb";
import { useToast } from "@/contexts/ToastContext";
import { useApi } from "@/hooks/useApi";
import { api } from "@/services/api";
import type { Banner } from "@/types/api";
import { cx } from "@/utils/classNames";
import styles from "./BannerList.module.scss";

export default function BannerList() {
  const { data, error, loading, reload } = useApi<Banner[]>("/api/admin/banners");
  const [editing, setEditing] = useState<Banner | "new" | null>(null);
  const [deleting, setDeleting] = useState<Banner | null>(null);
  const [toggling, setToggling] = useState<number | null>(null);
  const toast = useToast();
  const banners = data?.toSorted((a, b) => a.sortOrder - b.sortOrder || a.id - b.id);
  const nextOrder = Math.max(0, ...(banners ?? []).map((banner) => banner.sortOrder)) + 1;

  async function toggle(banner: Banner) {
    setToggling(banner.id);
    try {
      await api(`/api/admin/banners/${banner.id}`, "PUT", { ...toBannerInput(banner), active: !banner.active });
      toast(banner.active ? `Banner “${banner.title}” desativado.` : `Banner “${banner.title}” ativado.`);
      reload();
    } catch (err) {
      toast((err as Error).message, "error");
    } finally {
      setToggling(null);
    }
  }

  async function remove(banner: Banner) {
    await api(`/api/admin/banners/${banner.id}`, "DELETE");
    toast(`Banner “${banner.title}” excluído.`);
    reload();
  }

  return (
    <>
      <PageHeader title="Banners" description="Destaques do topo da página inicial da loja, exibidos em ordem crescente.">
        <Button variant="primary" onClick={() => setEditing("new")}>
          <Plus aria-hidden />
          Novo banner
        </Button>
      </PageHeader>

      <div className={styles.box}>
        {error ? (
          <ErrorState message={error} onRetry={reload} />
        ) : !banners ? (
          <Skeleton rows={3} />
        ) : banners.length === 0 ? (
          <EmptyState title="Nenhum banner cadastrado" description="Crie um banner para destacar ofertas e serviços na página inicial.">
            <Button variant="primary" onClick={() => setEditing("new")}>
              <Plus aria-hidden />
              Novo banner
            </Button>
          </EmptyState>
        ) : (
          <div aria-busy={loading} className={cx(styles.scroll, loading && styles.busy)}>
            <table className={styles.table}>
              <caption className="srOnly">Banners da página inicial</caption>
              <thead>
                <tr>
                  <th scope="col" className={styles.orderCell}>
                    Ordem
                  </th>
                  <th scope="col">
                    <span className="srOnly">Prévia</span>
                  </th>
                  <th scope="col">Banner</th>
                  <th scope="col">Botão</th>
                  <th scope="col">Ativo</th>
                  <th scope="col">
                    <span className="srOnly">Ações</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {banners.map((banner) => (
                  <tr key={banner.id}>
                    <td className={cx(styles.center, styles.mono, styles.muted)}>{banner.sortOrder}</td>
                    <td className={styles.previewCell}>
                      <Thumb src={banner.imageUrl} className={styles.preview} />
                    </td>
                    <td className={styles.titleCell}>
                      <span className={styles.title}>{banner.title}</span>
                      <span className={styles.subtitle}>{banner.subtitle}</span>
                    </td>
                    <td className={styles.nowrap}>
                      <span className={styles.ctaLabel}>{banner.ctaLabel}</span>
                      <span className={styles.ctaHref}>{banner.ctaHref}</span>
                    </td>
                    <td>
                      <Switch
                        label={`Banner “${banner.title}” ativo`}
                        hideLabel
                        checked={banner.active}
                        disabled={toggling === banner.id}
                        onChange={() => toggle(banner)}
                      />
                    </td>
                    <td className={styles.nowrap}>
                      <div className={styles.actions}>
                        <Button variant="icon" aria-label={`Editar ${banner.title}`} onClick={() => setEditing(banner)}>
                          <Pencil />
                        </Button>
                        <Button variant="iconDanger" aria-label={`Excluir ${banner.title}`} onClick={() => setDeleting(banner)}>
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

      <Dialog open={editing !== null} onClose={() => setEditing(null)} title={editing === "new" ? "Novo banner" : "Editar banner"}>
        <BannerForm
          banner={editing === "new" || editing === null ? undefined : editing}
          nextOrder={nextOrder}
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
        title="Excluir banner?"
        description={deleting ? `“${deleting.title}” sai da página inicial da loja. Esta ação não pode ser desfeita.` : ""}
        confirmLabel="Excluir banner"
        onConfirm={() => remove(deleting!)}
      />
    </>
  );
}
