"use client";

import { ExternalLink } from "lucide-react";
import { useParams } from "next/navigation";
import ItemForm from "@/components/items/ItemForm/ItemForm";
import Button from "@/components/ui/Button/Button";
import Card from "@/components/ui/Card/Card";
import ErrorState from "@/components/ui/ErrorState/ErrorState";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import { useApi } from "@/hooks/useApi";
import type { AdminItem, Category } from "@/types/api";
import { storeItemUrl } from "@/utils/store";

export default function ItemEditor() {
  const id = useParams().id as string | undefined;
  const categories = useApi<Category[]>("/api/admin/categories");
  const item = useApi<AdminItem>(id ? `/api/admin/items/${id}` : null);
  const error = categories.error ?? (id ? item.error : undefined);
  const ready = categories.data && (!id || item.data);

  return (
    <>
      <PageHeader
        title={id ? "Editar item" : "Novo item"}
        description={id ? item.data?.name : "Cadastre um produto, um serviço ou um equipamento para locação."}
      >
        {item.data?.active && (
          <Button variant="ghost" href={storeItemUrl(item.data.slug)} target="_blank" rel="noreferrer">
            <ExternalLink aria-hidden />
            Ver na loja
            <span className="srOnly"> (abre em nova aba)</span>
          </Button>
        )}
      </PageHeader>
      {error ? (
        <Card flush>
          <ErrorState
            message={error}
            onRetry={() => {
              categories.reload();
              item.reload();
            }}
          />
        </Card>
      ) : !ready ? (
        <Skeleton rows={8} />
      ) : (
        <ItemForm key={item.data?.id ?? "novo"} item={id ? item.data : undefined} categories={categories.data ?? []} />
      )}
    </>
  );
}
