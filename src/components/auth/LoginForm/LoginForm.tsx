"use client";

import { Eye, EyeOff, LogIn } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/layout/Logo/Logo";
import Button from "@/components/ui/Button/Button";
import Field from "@/components/ui/Field/Field";
import FormError from "@/components/ui/FormError/FormError";
import Input from "@/components/ui/Input/Input";
import { useSession } from "@/hooks/useSession";
import { api } from "@/services/api";
import { saveSession } from "@/services/session";
import type { Session } from "@/types/api";
import { STORE_URL } from "@/utils/store";
import { isEmail } from "@/utils/validation";
import styles from "./LoginForm.module.scss";

type Errors = { email?: string; password?: string };

export default function LoginForm() {
  const session = useSession();
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (session) router.replace("/");
  }, [session, router]);

  async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const next: Errors = {
      email: !email ? "Informe o e-mail." : isEmail(email) ? undefined : "Informe um e-mail válido.",
      password: password ? undefined : "Informe a senha.",
    };
    setErrors(next);
    setError("");
    const invalid = next.email ? "email" : next.password ? "password" : null;
    if (invalid) {
      (form.elements.namedItem(invalid) as HTMLInputElement).focus();
      return;
    }

    setPending(true);
    try {
      const result = await api<Session>("/api/auth/login", "POST", { email, password });
      if (result.user.role !== "admin") {
        setError("Esta conta é de cliente e não tem acesso ao painel. Entre com uma conta de administrador.");
        setPending(false);
        return;
      }
      saveSession(result);
    } catch (err) {
      setError((err as Error).message);
      setPending(false);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <Logo markSize={36} />
        </div>

        <div className={styles.card}>
          <div className={styles.stripe} aria-hidden>
            <span data-type="product" />
            <span data-type="service" />
            <span data-type="rental" />
          </div>
          <form noValidate onSubmit={onSubmit} className={styles.form}>
            <div>
              <h1 className={styles.title}>Entrar no painel</h1>
              <p className={styles.subtitle}>Use sua conta de administrador da loja.</p>
            </div>

            <Field label="E-mail" error={errors.email}>
              {(props) => <Input {...props} name="email" type="email" autoComplete="username" placeholder="voce@tudoincluso.dev" />}
            </Field>

            <Field label="Senha" error={errors.password}>
              {(props) => (
                <div className={styles.password}>
                  <Input {...props} name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" />
                  <Button
                    variant="icon"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label="Mostrar senha"
                    aria-pressed={showPassword}
                    className={styles.toggle}
                  >
                    {showPassword ? <EyeOff /> : <Eye />}
                  </Button>
                </div>
              )}
            </Field>

            <FormError message={error} />

            <Button type="submit" variant="primary" className={styles.submit} disabled={pending}>
              <LogIn aria-hidden />
              {pending ? "Entrando…" : "Entrar"}
            </Button>
          </form>
        </div>

        <p className={styles.footer}>
          Procurando a loja?{" "}
          <a href={STORE_URL} className={styles.storeLink}>
            Ir para a Tudo Incluso Store
          </a>
        </p>
      </div>
    </main>
  );
}
