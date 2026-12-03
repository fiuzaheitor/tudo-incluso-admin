import { clearSession, getSession } from "./session";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5080";

const statusMessages: Record<number, string> = {
  400: "Confira os dados enviados e tente de novo.",
  401: "Sua sessão expirou. Entre de novo.",
  403: "Sua conta não tem acesso a esta área.",
  404: "Registro não encontrado.",
  409: "A operação entra em conflito com outros registros.",
};

export async function api<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  const session = getSession();
  let res: Response;
  try {
    res = await fetch(API_URL + path, {
      method,
      headers: {
        ...(body !== undefined && { "Content-Type": "application/json" }),
        ...(session && { Authorization: `Bearer ${session.token}` }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new Error("Não foi possível conectar à API. Confira se ela está rodando e tente de novo.");
  }
  if (res.ok) return (res.status === 204 ? undefined : await res.json()) as T;
  if ((res.status === 401 || res.status === 403) && session) clearSession();
  const data = await res.json().catch(() => null);
  throw new Error(data?.message || statusMessages[res.status] || "A API respondeu com um erro inesperado. Tente de novo.");
}
