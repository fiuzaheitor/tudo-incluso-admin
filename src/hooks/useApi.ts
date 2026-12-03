import { useEffect, useState } from "react";
import { api } from "@/services/api";
import { getSession } from "@/services/session";

export function useApi<T>(path: string | null) {
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState<{ key: string; data?: T; error?: string }>();
  const key = path && `${version}:${path}`;

  useEffect(() => {
    // sem sessão o AdminShell já está redirecionando para /login
    if (!path || !key || !getSession()) return;
    let active = true;
    api<T>(path).then(
      (data) => active && setResult({ key, data }),
      (error: Error) => active && setResult({ key, error: error.message }),
    );
    return () => {
      active = false;
    };
  }, [path, key]);

  const current = result?.key === key;
  return {
    data: result?.data,
    error: current ? result?.error : undefined,
    loading: !current,
    reload: () => setVersion((v) => v + 1),
  };
}
