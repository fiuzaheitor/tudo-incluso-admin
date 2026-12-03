"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button/Button";
import EmptyState from "@/components/ui/EmptyState/EmptyState";
import ErrorState from "@/components/ui/ErrorState/ErrorState";
import FilterTabs from "@/components/ui/FilterTabs/FilterTabs";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Pagination from "@/components/ui/Pagination/Pagination";
import SearchForm from "@/components/ui/SearchForm/SearchForm";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import StatusBadge from "@/components/ui/StatusBadge/StatusBadge";
import { useApi } from "@/hooks/useApi";
import { useQuery } from "@/hooks/useQuery";
import type { Order, Paged } from "@/types/api";
import { cx } from "@/utils/classNames";
import { formatDateTime, formatMoney } from "@/utils/format";
import { itemTypes, orderStatuses, paymentLabels, statusLabels, typeLabels } from "@/utils/labels";
import styles from "./OrderList.module.scss";

const PAGE_SIZE = 10;

const tabs = [{ value: "", label: "Todos" }, ...orderStatuses.map((status) => ({ value: status, label: statusLabels[status] }))];

export default function OrderList() {
  const { params, update, apiQuery } = useQuery();
  const status = params.get("status") ?? "";
  const q = params.get("q") ?? "";
  const { data, error, loading, reload } = useApi<Paged<Order>>(`/api/admin/orders?${apiQuery(PAGE_SIZE, ["status", "q"])}`);

  return (
    <>
      <PageHeader title="Pedidos" description="Compras, contratações de serviço e locações feitas na loja." />

      <div className={styles.toolbar}>
        <FilterTabs label="Filtrar por status" options={tabs} value={status} onChange={(value) => update({ status: value })} />
        <SearchForm label="Buscar pedidos" placeholder="Código, nome ou e-mail" value={q} onSearch={(value) => update({ q: value })} />
      </div>

      <div className={styles.box}>
        {error ? (
          <ErrorState message={error} onRetry={reload} />
        ) : !data ? (
          <Skeleton />
        ) : data.items.length === 0 ? (
          <EmptyState
            title="Nenhum pedido encontrado"
            description={q || status ? "Ajuste a busca ou troque o filtro de status." : "Os pedidos feitos na loja aparecem aqui."}
          >
            {(q || status) && <Button onClick={() => update({ q: null, status: null })}>Limpar filtros</Button>}
          </EmptyState>
        ) : (
          <div aria-busy={loading} className={cx(styles.results, loading && styles.busy)}>
            <div className={styles.scroll}>
              <table className={styles.table}>
                <caption className="srOnly">Pedidos</caption>
                <thead>
                  <tr>
                    <th scope="col">Pedido</th>
                    <th scope="col">Cliente</th>
                    <th scope="col">Data</th>
                    <th scope="col">Pagamento</th>
                    <th scope="col">Status</th>
                    <th scope="col" className={styles.right}>
                      Total
                    </th>
                    <th scope="col">
                      <span className="srOnly">Ações</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((order) => {
                    const types = itemTypes.filter((type) => order.items.some((item) => item.type === type));
                    return (
                      <tr key={order.id}>
                        <td className={styles.nowrap}>
                          <Link href={`/pedidos/${order.id}`} className={styles.code}>
                            {order.code}
                          </Link>
                          <span className={styles.lines}>
                            {types.map((type) => (
                              <span key={type} className={styles.dot} data-type={type} title={typeLabels[type]} aria-hidden />
                            ))}
                            <span className="srOnly">Contém {types.map((type) => typeLabels[type]).join(", ")}</span>
                            <span className={styles.count}>
                              {order.items.length} {order.items.length === 1 ? "item" : "itens"}
                            </span>
                          </span>
                        </td>
                        <td className={styles.customerCell}>
                          <span className={styles.block}>{order.customer?.name ?? "Cliente removido"}</span>
                          {order.customer && <span className={styles.email}>{order.customer.email}</span>}
                        </td>
                        <td className={cx(styles.nowrap, styles.muted)}>{formatDateTime(order.createdAt)}</td>
                        <td className={styles.nowrap}>{paymentLabels[order.paymentMethod] ?? order.paymentMethod}</td>
                        <td>
                          <StatusBadge status={order.status} />
                        </td>
                        <td className={cx(styles.right, styles.mono, styles.nowrap)}>{formatMoney(order.total)}</td>
                        <td className={styles.actionCell}>
                          <Button variant="icon" href={`/pedidos/${order.id}`} aria-label={`Ver pedido ${order.code}`}>
                            <ChevronRight />
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <Pagination page={data.page} pageSize={data.pageSize} total={data.total} onChange={(next) => update({ page: next })} />
          </div>
        )}
      </div>
    </>
  );
}
