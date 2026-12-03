"use client";

import Button from "@/components/ui/Button/Button";
import EmptyState from "@/components/ui/EmptyState/EmptyState";
import ErrorState from "@/components/ui/ErrorState/ErrorState";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Pagination from "@/components/ui/Pagination/Pagination";
import SearchForm from "@/components/ui/SearchForm/SearchForm";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import { useApi } from "@/hooks/useApi";
import { useQuery } from "@/hooks/useQuery";
import type { Customer, Paged } from "@/types/api";
import { cx } from "@/utils/classNames";
import { formatDate, formatMoney, formatNumber } from "@/utils/format";
import styles from "./CustomerList.module.scss";

const PAGE_SIZE = 10;

export default function CustomerList() {
  const { params, update, apiQuery } = useQuery();
  const q = params.get("q") ?? "";
  const { data, error, loading, reload } = useApi<Paged<Customer>>(`/api/admin/customers?${apiQuery(PAGE_SIZE, ["q"])}`);

  return (
    <>
      <PageHeader title="Clientes" description="Contas cadastradas na loja, com pedidos e valor gasto." />

      <div className={styles.toolbar}>
        <SearchForm label="Buscar clientes" placeholder="Nome ou e-mail" value={q} onSearch={(value) => update({ q: value })} />
      </div>

      <div className={styles.box}>
        {error ? (
          <ErrorState message={error} onRetry={reload} />
        ) : !data ? (
          <Skeleton />
        ) : data.items.length === 0 ? (
          <EmptyState
            title="Nenhum cliente encontrado"
            description={q ? "Confira o nome ou o e-mail buscado." : "As contas criadas na loja aparecem aqui."}
          >
            {q && <Button onClick={() => update({ q: null })}>Limpar busca</Button>}
          </EmptyState>
        ) : (
          <div aria-busy={loading} className={cx(styles.results, loading && styles.busy)}>
            <div className={styles.scroll}>
              <table className={styles.table}>
                <caption className="srOnly">Clientes</caption>
                <thead>
                  <tr>
                    <th scope="col">Nome</th>
                    <th scope="col">E-mail</th>
                    <th scope="col">Telefone</th>
                    <th scope="col">Perfil</th>
                    <th scope="col">Cadastro</th>
                    <th scope="col" className={styles.right}>
                      Pedidos
                    </th>
                    <th scope="col" className={styles.right}>
                      Total gasto
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((customer) => (
                    <tr key={customer.id}>
                      <td className={styles.nameCell}>{customer.name}</td>
                      <td className={styles.muted}>
                        <a href={`mailto:${customer.email}`} className={styles.email}>
                          {customer.email}
                        </a>
                      </td>
                      <td className={cx(styles.mono, styles.nowrap)}>
                        {customer.phone ?? (
                          <>
                            <span className={styles.muted} aria-hidden>
                              -
                            </span>
                            <span className="srOnly">Não informado</span>
                          </>
                        )}
                      </td>
                      <td>
                        <span className={styles.role} data-role={customer.role}>
                          {customer.role === "admin" ? "Administrador" : "Cliente"}
                        </span>
                      </td>
                      <td className={cx(styles.nowrap, styles.muted)}>{formatDate(customer.createdAt)}</td>
                      <td className={cx(styles.right, styles.mono)}>{formatNumber(customer.ordersCount)}</td>
                      <td className={cx(styles.right, styles.mono, styles.nowrap)}>{formatMoney(customer.totalSpent)}</td>
                    </tr>
                  ))}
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
