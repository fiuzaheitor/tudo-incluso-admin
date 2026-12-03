"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import OrderStatusForm from "@/components/orders/OrderStatusForm/OrderStatusForm";
import Card from "@/components/ui/Card/Card";
import ErrorState from "@/components/ui/ErrorState/ErrorState";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import StatusBadge from "@/components/ui/StatusBadge/StatusBadge";
import Thumb from "@/components/ui/Thumb/Thumb";
import TypeBadge from "@/components/ui/TypeBadge/TypeBadge";
import { useApi } from "@/hooks/useApi";
import type { Order } from "@/types/api";
import { cx } from "@/utils/classNames";
import { formatDateTime, formatMoney, formatZip } from "@/utils/format";
import { paymentLabels, priceSuffix, shippingLabels } from "@/utils/labels";
import styles from "./OrderDetail.module.scss";

export default function OrderDetail() {
  const id = useParams().id as string;
  const { data: order, error, reload } = useApi<Order>(`/api/admin/orders/${id}`);

  if (error || !order) {
    return (
      <>
        <PageHeader title="Pedido" />
        {error ? (
          <Card flush>
            <ErrorState message={error} onRetry={reload} />
          </Card>
        ) : (
          <Skeleton rows={6} />
        )}
      </>
    );
  }

  return (
    <>
      <PageHeader title={`Pedido ${order.code}`} description={`Feito em ${formatDateTime(order.createdAt)}`}>
        <StatusBadge status={order.status} />
      </PageHeader>

      <div className={styles.columns}>
        <Card title="Itens" flush>
          <div className={styles.scroll}>
            <table className={styles.table}>
              <caption className="srOnly">Itens do pedido {order.code}</caption>
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col" className={styles.right}>
                    Preço unitário
                  </th>
                  <th scope="col" className={styles.right}>
                    Qtd.
                  </th>
                  <th scope="col" className={styles.right}>
                    Dias
                  </th>
                  <th scope="col" className={styles.right}>
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((line) => (
                  <tr key={line.id}>
                    <td className={styles.itemCell}>
                      <div className={styles.item}>
                        <Thumb src={line.imageUrl} />
                        <div className={styles.itemInfo}>
                          {line.itemId ? (
                            <Link href={`/itens/${line.itemId}`} className={styles.itemName}>
                              {line.name}
                            </Link>
                          ) : (
                            <span className={styles.itemName}>{line.name}</span>
                          )}
                          <div className={styles.itemMeta}>
                            <TypeBadge type={line.type} />
                            {!line.itemId && <span className={styles.note}>Item fora do catálogo</span>}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className={cx(styles.right, styles.mono, styles.nowrap)}>
                      {formatMoney(line.unitPrice)}
                      <span className={styles.muted}>{priceSuffix(line.type)}</span>
                    </td>
                    <td className={cx(styles.right, styles.mono)}>{line.quantity}</td>
                    <td className={cx(styles.right, styles.mono, styles.nowrap)}>
                      {line.rentalDays ? (
                        `${line.rentalDays} ${line.rentalDays === 1 ? "dia" : "dias"}`
                      ) : (
                        <>
                          <span className={styles.muted} aria-hidden>
                            -
                          </span>
                          <span className="srOnly">Não se aplica</span>
                        </>
                      )}
                    </td>
                    <td className={cx(styles.right, styles.mono, styles.nowrap)}>{formatMoney(line.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <dl className={styles.totals}>
            <div className={styles.totalRow}>
              <dt>Subtotal</dt>
              <dd>{formatMoney(order.subtotal)}</dd>
            </div>
            <div className={styles.totalRow}>
              <dt>Frete</dt>
              <dd>{order.shippingMethod === null ? "Sem frete" : order.shipping === 0 ? "Grátis" : formatMoney(order.shipping)}</dd>
            </div>
            <div className={styles.grandTotal}>
              <dt>Total</dt>
              <dd>{formatMoney(order.total)}</dd>
            </div>
          </dl>
        </Card>

        <div className={styles.sideColumn}>
          <Card title="Status do pedido">
            <OrderStatusForm key={order.status} order={order} onSaved={reload} />
          </Card>

          <Card title="Cliente">
            {order.customer ? (
              <div className={styles.customer}>
                <p className={styles.customerName}>{order.customer.name}</p>
                <a href={`mailto:${order.customer.email}`} className={styles.email}>
                  {order.customer.email}
                </a>
              </div>
            ) : (
              <p className={styles.removed}>A conta do cliente foi removida.</p>
            )}
          </Card>

          <Card title="Entrega">
            <dl className={styles.facts}>
              <div>
                <dt>Endereço</dt>
                <dd>{order.address}</dd>
              </div>
              <div>
                <dt>CEP</dt>
                <dd className={styles.mono}>{formatZip(order.zipCode)}</dd>
              </div>
              <div>
                <dt>Modalidade</dt>
                <dd>
                  {order.shippingMethod
                    ? (shippingLabels[order.shippingMethod] ?? order.shippingMethod)
                    : "Sem entrega, o pedido só tem serviços"}
                </dd>
              </div>
            </dl>
          </Card>

          <Card title="Pagamento">
            <dl className={styles.facts}>
              <div>
                <dt>Forma de pagamento</dt>
                <dd>{paymentLabels[order.paymentMethod] ?? order.paymentMethod}</dd>
              </div>
              <div>
                <dt>Valor</dt>
                <dd className={styles.mono}>{formatMoney(order.total)}</dd>
              </div>
            </dl>
            <p className={styles.simulated}>O pagamento é simulado pela loja.</p>
          </Card>
        </div>
      </div>
    </>
  );
}
