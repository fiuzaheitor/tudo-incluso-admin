"use client";

import { useState } from "react";
import Button from "@/components/ui/Button/Button";
import Field from "@/components/ui/Field/Field";
import FormError from "@/components/ui/FormError/FormError";
import Select from "@/components/ui/Select/Select";
import { useToast } from "@/contexts/ToastContext";
import { updateOrderStatus } from "@/services/orders";
import type { Order, OrderStatus } from "@/types/api";
import { orderStatuses, statusLabels } from "@/utils/labels";
import styles from "./OrderStatusForm.module.scss";

export default function OrderStatusForm({ order, onSaved }: { order: Order; onSaved: () => void }) {
  const toast = useToast();
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await updateOrderStatus(order.id, status);
      toast(`Pedido ${order.code} agora está ${statusLabels[status].toLowerCase()}.`);
      onSaved();
    } catch (err) {
      setError((err as Error).message);
      setSaving(false);
    }
  }

  if (order.status === "canceled") {
    return <p className={styles.locked}>Este pedido foi cancelado. Pedidos cancelados não podem ser reabertos.</p>;
  }

  return (
    <form onSubmit={onSubmit} className={styles.form}>
      <Field
        label="Novo status"
        hint={status === "canceled" ? "O cancelamento não pode ser desfeito e devolve os produtos ao estoque." : undefined}
      >
        {(props) => (
          <Select {...props} value={status} onChange={(e) => setStatus(e.target.value as OrderStatus)}>
            {orderStatuses.map((value) => (
              <option key={value} value={value}>
                {statusLabels[value]}
              </option>
            ))}
          </Select>
        )}
      </Field>
      <FormError message={error} />
      <Button type="submit" variant="primary" disabled={saving || status === order.status}>
        {saving ? "Salvando…" : "Atualizar status"}
      </Button>
    </form>
  );
}
