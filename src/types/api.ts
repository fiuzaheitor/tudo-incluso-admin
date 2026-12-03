export type ItemType = "product" | "service" | "rental";
export type OrderStatus = "received" | "processing" | "shipped" | "completed" | "canceled";

export type Paged<T> = { items: T[]; total: number; page: number; pageSize: number };

export type User = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: "customer" | "admin";
  zipCode: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  createdAt: string;
};

export type Category = { id: number; name: string; slug: string; type: ItemType; icon: string; itemCount: number };

export type AdminItem = {
  id: number;
  type: ItemType;
  name: string;
  slug: string;
  shortDescription: string;
  imageUrl: string;
  price: number;
  oldPrice: number | null;
  rating: number;
  reviewCount: number;
  featured: boolean;
  stock: number;
  category: { id: number; name: string; slug: string };
  description: string;
  specs: string;
  active: boolean;
  categoryId: number;
  createdAt: string;
};

export type ItemInput = {
  type: ItemType;
  name: string;
  shortDescription: string;
  description: string;
  specs: string;
  imageUrl: string;
  price: number;
  oldPrice: number | null;
  stock: number;
  featured: boolean;
  active: boolean;
  categoryId: number;
};

export type Banner = {
  id: number;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaLabel: string;
  ctaHref: string;
  active: boolean;
  sortOrder: number;
};

export type BannerInput = Omit<Banner, "id">;

export type OrderItem = {
  id: number;
  itemId: number | null;
  type: ItemType;
  name: string;
  imageUrl: string;
  unitPrice: number;
  quantity: number;
  rentalDays: number | null;
  total: number;
};

export type Order = {
  id: number;
  code: string;
  status: OrderStatus;
  paymentMethod: string;
  shippingMethod: string | null;
  subtotal: number;
  shipping: number;
  total: number;
  zipCode: string;
  address: string;
  createdAt: string;
  items: OrderItem[];
  customer: { id: number; name: string; email: string } | null;
};

export type Customer = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: string;
  createdAt: string;
  ordersCount: number;
  totalSpent: number;
};

export type AdminReview = {
  id: number;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
  itemId: number;
  itemName: string;
  itemSlug: string;
};

export type Stats = {
  revenue: number;
  ordersCount: number;
  customersCount: number;
  itemsCount: number;
  averageTicket: number;
  revenueByDay: { date: string; total: number }[];
  ordersByStatus: { status: OrderStatus; count: number }[];
  revenueByType: { type: ItemType; total: number }[];
  topItems: { itemId: number | null; name: string; quantity: number; revenue: number }[];
  recentOrders: Order[];
};

export type Session = { token: string; user: User };
