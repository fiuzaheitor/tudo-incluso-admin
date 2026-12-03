import type { Session } from "@/types/api";

const SESSION_KEY = "ti.admin.token";
const listeners = new Set<() => void>();

export function readSession() {
  try {
    return localStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

export function parseSession(raw: string | null): Session | null {
  try {
    const session = raw ? JSON.parse(raw) : null;
    return session?.token && session?.user ? session : null;
  } catch {
    return null;
  }
}

export const getSession = () => parseSession(readSession());

export function subscribeSession(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function saveSession(session: Session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  listeners.forEach((listener) => listener());
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
  listeners.forEach((listener) => listener());
}
