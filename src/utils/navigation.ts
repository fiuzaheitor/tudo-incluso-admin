import { Boxes, FolderTree, ImageIcon, LayoutDashboard, Receipt, Star, Users, type LucideIcon } from "lucide-react";

export type NavItem = { href: string; label: string; icon: LucideIcon };

export const navGroups: { label?: string; items: NavItem[] }[] = [
  { items: [{ href: "/", label: "Visão geral", icon: LayoutDashboard }] },
  {
    label: "Catálogo",
    items: [
      { href: "/itens", label: "Itens", icon: Boxes },
      { href: "/categorias", label: "Categorias", icon: FolderTree },
      { href: "/banners", label: "Banners", icon: ImageIcon },
    ],
  },
  {
    label: "Vendas",
    items: [
      { href: "/pedidos", label: "Pedidos", icon: Receipt },
      { href: "/clientes", label: "Clientes", icon: Users },
      { href: "/avaliacoes", label: "Avaliações", icon: Star },
    ],
  },
];

export const sectionLabels: Record<string, string> = Object.fromEntries(
  navGroups.flatMap((group) => group.items.map((item) => [item.href, item.label])),
);

export const isActivePath = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
