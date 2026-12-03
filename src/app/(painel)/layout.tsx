import AdminShell from "@/components/layout/AdminShell/AdminShell";

export default function PainelLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
