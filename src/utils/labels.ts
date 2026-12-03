import type { ItemType, OrderStatus } from "@/types/api";

export const itemTypes: ItemType[] = ["product", "service", "rental"];
export const orderStatuses: OrderStatus[] = ["received", "processing", "shipped", "completed", "canceled"];

export const typeLabels: Record<ItemType, string> = { product: "Produto", service: "Serviço", rental: "Locação" };
export const typePluralLabels: Record<ItemType, string> = { product: "Produtos", service: "Serviços", rental: "Locação" };

export const statusLabels: Record<OrderStatus, string> = {
  received: "Recebido",
  processing: "Em andamento",
  shipped: "Enviado",
  completed: "Concluído",
  canceled: "Cancelado",
};

export const paymentLabels: Record<string, string> = { pix: "Pix", card: "Cartão de crédito", boleto: "Boleto" };
export const shippingLabels: Record<string, string> = { standard: "Econômico", express: "Expresso" };

export const priceLabels: Record<ItemType, string> = {
  product: "Preço",
  service: "Preço base",
  rental: "Preço por dia",
};

export const priceSuffix = (type: ItemType) => (type === "rental" ? "/dia" : "");
