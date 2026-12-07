import Link from "next/link";
import Image from "next/image";
import { requireAdmin } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";
import { VerificationBadge } from "@/components/status-badge";
import { CatMarkIcon } from "@/components/icons";

export const instant = false;

export default async function AdminOverviewPage() {
  await requireAdmin();
  const supabase = await createClient();

  const { data: cats } = await supabase
    .from("cats")
    .select("id, name, breed, sex, city, state, photo_url, vaccination_status, reviewed_at, is_active, created_at")
    .order("created_at", { ascending: false });

  const all = cats ?? [];
  const pending = all.filter((c) => c.vaccination_status === "pending" && c.is_active);
  const verified = all.filter((c) => c.vaccination_status === "verified");
  const rejected = all.filter((c) => c.vaccination_status === "rejected");

  const reviewed = all
    .filter((c) => c.reviewed_at)
    .sort((a, b) => (a.reviewed_at! < b.reviewed_at! ? 1 : -1))
    .slice(0, 5);

  const stats = [
    { label: "Total cat profiles", value: all.length, href: "/admin/cats" },
    { label: "Pending verification", value: pending.length, href: "/admin/verifications" },
    { label: "Verified cats", value: verified.length, href: "/admin/verified" },
    { label: "Rejected certificates", value: rejected.length, href: "/admin/rejected" },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-serif text-2xl font-medium tracking-tight text-ink">Overview</h1>
        <p className="mt-0.5 text-sm text-muted">
          Vaccination verification and cat profile management at a glance.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <p className="text-2xl font-medium tabular-nums text-ink">{stat.value}</p>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.08em] text-muted">
              {stat.label}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-border bg-surface">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <h2 className="text-sm font-medium text-ink">Pending verification queue</h2>
            <Link
              href="/admin/verifications"
              className="text-xs font-medium text-accent-hover hover:underline"
            >
              View all →
            </Link>
          </div>
          {pending.length > 0 ? (
            <ul className="divide-y divide-border">
              {pending.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/admin/verifications/${cat.id}`}
                    className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-surface-alt"
                  >
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md bg-surface-alt">
                      {cat.photo_url ? (
                        <Image src={cat.photo_url} alt={cat.name} fill sizes="40px" className="object-cover" />
                      ) : (
                        <div className="flex h-full items-center justify-center text-muted-2">
                          <CatMarkIcon className="h-4 w-4" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">{cat.name}</p>
                      <p className="truncate text-xs text-muted">
                        {cat.breed} · {cat.city}, {cat.state}
                      </p>
                    </div>
                    <VerificationBadge status={cat.vaccination_status} />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-8 text-center text-sm text-muted">
              No pending certificates — the queue is empty.
            </p>
          )}
        </section>

        <section className="rounded-lg border border-border bg-surface">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <h2 className="text-sm font-medium text-ink">Recent verification activity</h2>
            <Link href="/admin/history" className="text-xs font-medium text-accent-hover hover:underline">
              View all →
            </Link>
          </div>
          {reviewed.length > 0 ? (
            <ul className="divide-y divide-border">
              {reviewed.map((cat) => (
                <li key={cat.id} className="flex items-center justify-between gap-3 px-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">{cat.name}</p>
                    <p className="truncate text-xs text-muted">
                      Reviewed {new Date(cat.reviewed_at!).toLocaleDateString("en-MY", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <VerificationBadge status={cat.vaccination_status} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-8 text-center text-sm text-muted">
              No verification activity yet.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
