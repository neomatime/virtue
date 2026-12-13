"use client";

import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { PageSkeleton } from "@/components/loading/page-skeleton";
import { useSessionStore } from "@/stores/session-store";

export function SignedInOnly({ children }: { children: React.ReactNode }) {
  const hydrated = useSyncExternalStore(
    (cb) => useSessionStore.persist.onFinishHydration(cb),
    () => useSessionStore.persist.hasHydrated(),
    () => false,
  );
  const userId = useSessionStore((s) => s.userId);
  const router = useRouter();

  useEffect(() => {
    if (hydrated && !userId) router.replace("/");
  }, [hydrated, userId, router]);

  return hydrated && userId ? children : <PageSkeleton />;
}
