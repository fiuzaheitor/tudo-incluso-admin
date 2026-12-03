import type { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm/LoginForm";

export const metadata: Metadata = { title: "Entrar" };

export default function LoginPage() {
  return <LoginForm />;
}
