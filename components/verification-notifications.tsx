"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type CatRow = {
  id: string;
  vaccination_status: "pending" | "verified" | "rejected";
  is_active: boolean;
};

type Toast = { id: string; text: string };

export function VerificationNotifications() {
  const [pendingCount, setPendingCount] = useState(0);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const router = useRouter();

  const pushToast = useCallback((text: string) => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 6000);
  }, []);

  const refreshCount = useCallback(async () => {
    const supabase = createClient();
    const { count } = await supabase
      .from("cats")
      .select("id", { count: "exact", head: true })
      .eq("vaccination_status", "pending")
      .eq("is_active", true);
    setPendingCount(count ?? 0);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      void refreshCount();
    }, 0);

    const supabase = createClient();

    const channel = supabase
      .channel("cat-verifications-notifications")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "cats" },
        (payload) => {
          const row = payload.new as CatRow;
          if (row.vaccination_status !== "pending" || !row.is_active) return;
          pushToast("A new certificate is waiting for review 📋");
          void refreshCount();
          // Re-run the current route so the queue shows the new submission.
          router.refresh();
        },
      )
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "cats" },
        (payload) => {
          const row = payload.new as CatRow;
          void refreshCount();
          if (row.vaccination_status === "pending") return;
          pushToast("The verification queue changed");
          void refreshCount();
          router.refresh();
        },
      )
      .subscribe();

    return () => {
      clearTimeout(t);
      void supabase.removeChannel(channel);
    };
  }, [pushToast, refreshCount, router]);

  return (
    <>
      {pendingCount > 0 ? (
        <span className="ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-accent-hover px-1 text-[10px] font-semibold leading-4 text-white">
          {pendingCount > 9 ? "9+" : pendingCount}
        </span>
      ) : null}
      <div className="pointer-events-none fixed right-4 top-16 z-50 flex flex-col gap-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto rounded-md border border-border bg-surface px-4 py-3 text-sm text-ink shadow-[0_4px_16px_rgba(48,40,32,0.08)]"
            role="status"
          >
            {toast.text}
          </div>
        ))}
      </div>
    </>
  );
}
