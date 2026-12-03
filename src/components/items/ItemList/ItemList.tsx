"use client";

import { Pencil, Plus, Star, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Button from "@/components/ui/Button/Button";
import ConfirmDialog from "@/components/ui/ConfirmDialog/ConfirmDialog";
import EmptyState from "@/components/ui/EmptyState/EmptyState";
import ErrorState from "@/components/ui/ErrorState/ErrorState";
import FilterTabs from "@/components/ui/FilterTabs/FilterTabs";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Pagination from "@/components/ui/Pagination/Pagination";
import SearchForm from "@/components/ui/SearchForm/SearchForm";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import Thumb from "@/components/ui/Thumb/Thumb";
import TypeBadge from "@/components/ui/TypeBadge/TypeBadge";
import { useToast } from "@/contexts/ToastContext";
import { useApi } from "@/hooks/useApi";
import { useQuery } from "@/hooks/useQuery";
import { api } from "@/services/api";
import type { AdminItem, Paged } from "@/types/api";
import { cx } from "@/utils/classNames";
import { formatMoney, formatNumber } from "@/utils/format";
import { priceSuffix } from "@/utils/labels";
import styles from "./ItemList.module.scss";

const PAGE_SIZE = 10;

const tabs = [
  { value: "", label: "Todos" },
  { value: "product", label: "Produtos" },
  { value: "service", label: "Serviços" },
  { value: "rental", label: "Locação" },
];

// só produtos têm estoque controlado pela loja
function stockLevel(item: AdminItem) {
  if (item.type !== "product") return "untracked";
  return item.stock === 0 ? "out" : item.stock < 5 ? "low" : "ok";
}

export default function ItemList() {
  const { params, page, update, apiQuery } = useQuery();
  const type = params.get("type") ?? "";
  const q = params.get("q") ?? "";
  const { data, error, loading, reload } = useApi<Paged<AdminItem>>(`/api/admin/items?${apiQuery(PAGE_SIZE, ["type", "q"])}`);
  const [deleting, setDeleting] = useState<AdminItem | null>(null);
  const toast = useToast();

  async function remove(item: AdminItem) {
    await api(`/api/admin/items/${item.id}`, "DELETE");
    toast(`Item “${item.name}” excluído.`);
    if (data?.items.length === 1 && page > 1) update({ page: page - 1 });
    else reload();
  }

  return (
    <>
      <PageHeader title="Itens" description="Produtos à venda, serviços e equipamentos para locação.">
        <Button variant="primary" href="/itens/novo">
          <Plus aria-hidden />
          Novo item
        </Button>
      </PageHeader>

      <div className={styles.toolbar}>
        <FilterTabs label="Filtrar por tipo" options={tabs} value={type} onChange={(value) => update({ type: value })} />
        <SearchForm label="Buscar itens" placeholder="Buscar por nome ou descrição" value={q} onSearch={(value) => update({ q: value })} />
      </div>

      <div className={styles.box}>
        {error ? (
          <ErrorState message={error} onRetry={reload} />
        ) : !data ? (
          <Skeleton />
        ) : data.items.length === 0 ? (
          q || type ? (
            <EmptyState title="Nenhum item encontrado" description="Ajuste a busca ou troque o filtro de tipo.">
              <Button onClick={() => update({ q: null, type: null })}>Limpar filtros</Button>
            </EmptyState>
          ) : (
            <EmptyState title="Nenhum item cadastrado" description="Cadastre o primeiro produto, serviço ou equipamento para locação.">
              <Button variant="primary" href="/itens/novo">
                <Plus aria-hidden />
                Novo item
              </Button>
            </EmptyState>
          )
        ) : (
          <div aria-busy={loading} className={cx(styles.results, loading && styles.busy)}>
            <div className={styles.scroll}>
              <table className={styles.table}>
                <caption className="srOnly">Itens do catálogo</caption>
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="srOnly">Imagem</span>
                    </th>
                    <th scope="col">Nome</th>
                    <th scope="col">Categoria</th>
                    <th scope="col">Tipo</th>
                    <th scope="col" className={styles.right}>
                      Preço
                    </th>
                    <th scope="col" className={styles.right}>
                      Estoque
                    </th>
                    <th scope="col" className={styles.center}>
                      Destaque
                    </th>
                    <th scope="col">Situação</th>
                    <th scope="col">
                      <span className="srOnly">Ações</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((item) => (
                    <tr key={item.id}>
                      <td className={styles.thumbCell}>
                        <Thumb src={item.imageUrl} />
                      </td>
                      <td className={styles.nameCell}>
                        <Link href={`/itens/${item.id}`} className={styles.name}>
                          {item.name}
                        </Link>
                        <span className={styles.slug}>{item.slug}</span>
                      </td>
                      <td className={cx(styles.nowrap, styles.muted)}>{item.category.name}</td>
                      <td>
                        <TypeBadge type={item.type} />
                      </td>
                      <td className={cx(styles.right, styles.mono, styles.nowrap)}>
                        {formatMoney(item.price)}
                        <span className={styles.muted}>{priceSuffix(item.type)}</span>
                        {item.oldPrice !== null && (
                          <span className={styles.oldPrice}>
                            <span className="srOnly">De </span>
                            {formatMoney(item.oldPrice)}
                          </span>
                        )}
                      </td>
                      <td className={cx(styles.right, styles.mono, styles.stock)} data-level={stockLevel(item)}>
                        {item.type === "service" ? (
                          <>
                            <span aria-hidden>-</span>
                            <span className="srOnly">Sem controle de estoque</span>
                          </>
                        ) : (
                          formatNumber(item.stock)
                        )}
                      </td>
                      <td className={styles.center}>
                        <Star className={item.featured ? styles.featured : styles.notFeatured} aria-hidden />
                        <span className="srOnly">{item.featured ? "Em destaque" : "Sem destaque"}</span>
                      </td>
                      <td>
                        <span className={styles.status} data-active={item.active}>
                          <span className={styles.statusDot} aria-hidden />
                          {item.active ? "Ativo" : "Inativo"}
                        </span>
                      </td>
                      <td className={styles.nowrap}>
                        <div className={styles.actions}>
                          <Button variant="icon" href={`/itens/${item.id}`} aria-label={`Editar ${item.name}`}>
                            <Pencil />
                          </Button>
                          <Button variant="iconDanger" aria-label={`Excluir ${item.name}`} onClick={() => setDeleting(item)}>
                            <Trash2 />
                          </Button>
                        </div>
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
        title="Excluir item?"
        description={
          deleting
            ? `“${deleting.name}” sai do catálogo. Pedidos antigos continuam com o nome, a imagem e o preço da época da compra.`
            : ""
        }
        confirmLabel="Excluir item"
        onConfirm={() => remove(deleting!)}
      />
    </>
  );
}
