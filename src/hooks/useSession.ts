import { useMemo, useSyncExternalStore } from "react";
import { parseSession, readSession, subscribeSession } from "@/services/session";

// undefined até ler o localStorage, null quando não há login
export function useSession() {
  const raw = useSyncExternalStore(subscribeSession, readSession, () => undefined);
  return useMemo(() => (raw === undefined ? undefined : parseSession(raw)), [raw]);
}
