import Image from "next/image";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";
import { VerificationBadge } from "@/components/status-badge";
import { CatMarkIcon } from "@/components/icons";

export const instant = false;

type CatManagementPageProps = {
  searchParams: Promise<{ status?: string; q?: string }>;
};

const STATUS_FILTERS = [
  { value: "", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "verified", label: "Verified" },
  { value: "rejected", label: "Rejected" },
];

export default async function AdminCatManagementPage({ searchParams }: CatManagementPageProps) {
  await requireAdmin();
  const params = await searchParams;
  const status = STATUS_FILTERS.some((f) => f.value === params.status && f.value !== "")
    ? params.status!
    : "";
  const search = (params.q ?? "").trim();

  const supabase = await createClient();

  let query = supabase
    .from("cats")
    .select("id, name, breed, sex, city, state, photo_url, vaccination_status, is_active, created_at, owner_id")
    .order("created_at", { ascending: false });

  if (status) query = query.eq("vaccination_status", status);

  const { data: cats } = await query;
  const all = cats ?? [];
  const list = search
    ? all.filter((cat) =>
        `${cat.name} ${cat.breed} ${cat.city}`.toLowerCase().includes(search.toLowerCase()),
      )
    : all;

  const ownerIds = [...new Set(all.map((cat) => cat.owner_id))];
  const { data: owners } = ownerIds.length
    ? await supabase.from("profiles").select("id, full_name").in("id", ownerIds)
    : { data: [] as never[] };
  const ownerMap = new Map((owners ?? []).map((owner) => [owner.id, owner]));

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-serif text-2xl font-medium tracking-tight text-ink">Cat management</h1>
        <p className="mt-0.5 text-sm text-muted">
          All cat profiles in the system, regardless of verification status.
        </p>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-1 rounded-md bg-surface-alt p-1">
          {STATUS_FILTERS.map((filter) => (
            <Link
              key={filter.value}
              href={
                filter.value
                  ? `/admin/cats?status=${filter.value}${search ? `&q=${encodeURIComponent(search)}` : ""}`
                  : `/admin/cats${search ? `?q=${encodeURIComponent(search)}` : ""}`
              }
              aria-current={status === filter.value ? "page" : undefined}
              className={`rounded px-3 py-1.5 text-sm font-medium transition-colors ${
                status === filter.value ? "bg-surface text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {filter.label}
            </Link>
          ))}
        </div>
        <form method="get" className="flex items-center gap-2">
          {status ? <input type="hidden" name="status" value={status} /> : null}
          <input
            type="search"
            name="q"
            defaultValue={search}
            placeholder="Search name, breed, or city…"
            aria-label="Search cats"
            className="w-56 rounded-md border border-border-strong bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted-2 focus:border-accent focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-md border border-border-strong bg-surface px-3 py-2 text-sm font-medium text-muted transition-colors hover:border-accent hover:text-ink"
          >
            Search
          </button>
        </form>
      </div>

      <p className="mb-3 text-sm text-muted-2">
        {list.length} {list.length === 1 ? "cat" : "cats"}
        {status ? ` · ${status}` : ""}
      </p>

      {list.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border-strong bg-surface px-6 py-12 text-center">
          <h3 className="text-base font-medium text-ink">No cats found</h3>
          <p className="mt-1 text-sm text-muted">
            {search ? "Try a different search term or clear the filters." : "No cat profiles match this filter."}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-alt/50 text-xs font-medium uppercase tracking-[0.08em] text-muted">
                <th className="px-4 py-3">Cat</th>
                <th className="px-4 py-3">Breed · Sex</th>
                <th className="px-4 py-3">Owner</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Created</th>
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
                    {new Date(cat.created_at).toLocaleDateString("en-MY", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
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
                        Inspect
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
