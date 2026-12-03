import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function useQuery() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const page = Math.max(1, Math.floor(Number(params.get("page"))) || 1);

  function update(changes: Record<string, string | number | null>) {
    const next = new URLSearchParams(params.toString());
    if (!("page" in changes)) next.delete("page");
    for (const [key, value] of Object.entries(changes)) {
      if (value === null || value === "" || (key === "page" && value === 1)) next.delete(key);
      else next.set(key, String(value));
    }
    const search = next.toString();
    router.push(search ? `${pathname}?${search}` : pathname, { scroll: false });
  }

  function apiQuery(pageSize: number, keys: string[]) {
    const query = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
    for (const key of keys) {
      const value = params.get(key);
      if (value) query.set(key, value);
    }
    return query.toString();
  }

  return { params, page, update, apiQuery };
}
