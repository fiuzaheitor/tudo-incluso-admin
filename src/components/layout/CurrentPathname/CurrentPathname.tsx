"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function CurrentPathname({ children }: { children: (pathname: string) => ReactNode }) {
  return children(usePathname());
}
