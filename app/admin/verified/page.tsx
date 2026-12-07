import Image from "next/image";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";
import { VerificationBadge } from "@/components/status-badge";
import { CatMarkIcon } from "@/components/icons";

export const instant = false;

export default async function AdminVerifiedCatsPage() {
  await requireAdmin();
  const supabase = await createClient();

  const { data: cats } = await supabase
    .from("cats")
    .select("id, name, breed, sex, city, state, photo_url, vaccination_status, reviewed_at, is_active, owner_id")
    .eq("vaccination_status", "verified")
    .order("reviewed_at", { ascending: false, nullsFirst: false });

  const ownerIds = [...new Set((cats ?? []).map((cat) => cat.owner_id))];
  const { data: owners } = ownerIds.length
    ? await supabase.from("profiles").select("id, full_name").in("id", ownerIds)
    : { data: [] as never[] };
  const ownerMap = new Map((owners ?? []).map((owner) => [owner.id, owner]));

  const list = cats ?? [];

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-serif text-2xl font-medium tracking-tight text-ink">Verified cats</h1>
        <p className="mt-0.5 text-sm text-muted">
          Cats with admin-verified vaccination certificates — eligible to appear in Discover.
        </p>
      </div>

      {list.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border-strong bg-surface px-6 py-12 text-center">
          <h3 className="text-base font-medium text-ink">No verified cats</h3>
          <p className="mt-1 text-sm text-muted">
            Certificates you verify will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-alt/50 text-xs font-medium uppercase tracking-[0.08em] text-muted">
                <th className="px-4 py-3">Cat</th>
                <th className="px-4 py-3">Breed · Sex</th>
                <th className="px-4 py-3">Owner</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Reviewed</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {list.map((cat) => (
                <tr key={cat.id} className="transition-colors hover:bg-surface-alt/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md bg-surface-alt">
                        {cat.photo_url ? (
                          <Image src={cat.photo_url} alt={cat.name} fill sizes="40px" className="object-cover" />
                        ) : (
                          <div className="flex h-full items-center justify-center text-muted-2">
                            <CatMarkIcon className="h-4 w-4" />
                          </div>
                        )}
                      </div>
                      <span className="font-medium text-ink">
                        {cat.name}
                        {!cat.is_active ? (
                          <span className="ml-2 rounded-md bg-chip px-1.5 py-0.5 text-xs font-medium text-muted">
                            Inactive
                          </span>
                        ) : null}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {cat.breed} · {cat.sex === "male" ? "M" : "F"}
                  </td>
                  <td className="px-4 py-3 text-ink">{ownerMap.get(cat.owner_id)?.full_name ?? "—"}</td>
                  <td className="px-4 py-3 text-muted">{cat.city}, {cat.state}</td>
                  <td className="px-4 py-3 text-muted">
                    {cat.reviewed_at
                      ? new Date(cat.reviewed_at).toLocaleDateString("en-MY", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })
                      : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <VerificationBadge status={cat.vaccination_status} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/admin/verifications/${cat.id}`}
                        className="rounded-md border border-accent/40 px-3 py-1.5 text-xs font-medium text-accent-hover transition-colors hover:bg-accent-soft"
                      >
                        View details
                      </Link>
                      <Link
                        href={`/admin/cats/${cat.id}/edit`}
                        className="rounded-md border border-border-strong px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent hover:text-ink"
                      >
                        Edit
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
