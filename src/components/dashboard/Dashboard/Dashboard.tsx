"use client";

import Link from "next/link";
import KpiList from "@/components/dashboard/KpiList/KpiList";
import OrdersByStatus from "@/components/dashboard/OrdersByStatus/OrdersByStatus";
import RecentOrders from "@/components/dashboard/RecentOrders/RecentOrders";
import RevenueByType from "@/components/dashboard/RevenueByType/RevenueByType";
import RevenueChart from "@/components/dashboard/RevenueChart/RevenueChart";
import TopItems from "@/components/dashboard/TopItems/TopItems";
import Card from "@/components/ui/Card/Card";
import ErrorState from "@/components/ui/ErrorState/ErrorState";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import { useApi } from "@/hooks/useApi";
import type { Stats } from "@/types/api";
import { formatMoney } from "@/utils/format";
import styles from "./Dashboard.module.scss";

export default function Dashboard() {
  const { data: stats, error, reload } = useApi<Stats>("/api/admin/stats");

  return (
    <>
      <PageHeader title="Visão geral" description="Vendas, serviços e locações da loja em um só lugar." />
      {error ? (
        <Card flush>
          <ErrorState message={error} onRetry={reload} />
        </Card>
      ) : !stats ? (
        <div role="status" className={styles.layout}>
          <span className="srOnly">Carregando…</span>
          <div className={styles.skeletonKpis} />
          <div className={styles.row}>
            <div className={`${styles.skeletonBlock} ${styles.wide}`} />
            <div className={styles.skeletonBlock} />
          </div>
        </div>
      ) : (
        <div className={styles.layout}>
          <KpiList stats={stats} />

          <Card title="Receita por linha de negócio" description="Venda de produtos, serviços e locação, sem pedidos cancelados">
            <RevenueByType data={stats.revenueByType} />
          </Card>

          <div className={styles.row}>
            <Card
              title="Faturamento diário"
              description="Últimos 14 dias"
              className={styles.wide}
              action={<p className={styles.periodTotal}>{formatMoney(stats.revenueByDay.reduce((sum, day) => sum + day.total, 0))}</p>}
            >
              <RevenueChart days={stats.revenueByDay} />
            </Card>
            <Card title="Pedidos por status" description="Todos os pedidos">
              <OrdersByStatus data={stats.ordersByStatus} />
            </Card>
          </div>

          <div className={styles.row}>
            <Card
              title="Pedidos recentes"
              flush
              className={styles.wide}
              action={
                <Link href="/pedidos" className={styles.seeAll}>
                  Ver todos
                </Link>
              }
            >
              <RecentOrders orders={stats.recentOrders} />
            </Card>
            <Card title="Mais vendidos" flush>
              <TopItems items={stats.topItems} />
            </Card>
          </div>
        </div>
      )}
    </>
  );
}
