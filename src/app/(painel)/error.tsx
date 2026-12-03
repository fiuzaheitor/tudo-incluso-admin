"use client";

import Card from "@/components/ui/Card/Card";
import ErrorState from "@/components/ui/ErrorState/ErrorState";

export default function PainelError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <Card flush>
      <ErrorState message="Algo deu errado ao mostrar esta página. Tente de novo." onRetry={retry} />
    </Card>
  );
}
