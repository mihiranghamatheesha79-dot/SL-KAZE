"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Re-mounts on route change so the cinematic page transition plays. */
export function PageShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}
