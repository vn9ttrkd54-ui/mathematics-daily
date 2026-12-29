"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// UX only. Enforcement is in the server Auth guard, database pre-request hook,
// and restrictive RLS; removing this component cannot grant account access.
export default function AccountAccessGate() {
  const pathname = usePathname();
  const lastVerified = useRef(-Infinity);
  useEffect(() => {
    if (["/auth/resolve", "/contact", "/privacy", "/terms", "/acceptable-use"].includes(pathname)) return;
    let disposed = false;
    let pending = false;
    const controller = new AbortController();
    const check = async () => {
      if (pending || document.visibilityState === "hidden") return;
      pending = true;
      try {
        const response = await fetch("/api/account/moderation", { cache: "no-store", signal: AbortSignal.any([controller.signal, AbortSignal.timeout(9000)]) });
        const body = response.ok ? await response.json() : null;
        if (!disposed && response.ok && body) lastVerified.current = performance.now();
        if (!disposed && (body?.restriction === "rename" || body?.restriction === "suspended")) window.location.replace("/auth/resolve");
      } catch { /* Existing page remains usable during transient failures; writes still fail closed. */ }
      finally { pending = false; }
    };
    // Keep the safety poll on its own clock even during rapid navigation.
    // A route change should not restart the 30s window or duplicate a fresh check.
    const age = performance.now() - lastVerified.current;
    if (age >= 5_000) void check();
    let timer: number;
    const first = window.setTimeout(() => {
      void check();
      timer = window.setInterval(check, 30_000);
    }, age < 5_000 ? 30_000 - age : 30_000);
    window.addEventListener("focus", check);
    return () => { disposed = true; controller.abort(); window.clearTimeout(first); window.clearInterval(timer); window.removeEventListener("focus", check); };
  }, [pathname]);
  return null;
}
