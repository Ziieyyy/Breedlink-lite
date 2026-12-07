import Image from "next/image";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";
import { VerificationBadge } from "@/components/status-badge";
import { CatMarkIcon } from "@/components/icons";

export const instant = false;

export default async function AdminRejectedCatsPage() {
  await requireAdmin();
  const supabase = await createClient();

  const { data: cats } = await supabase
    .from("cats")
    .select("id, name, breed, sex, city, state, photo_url, vaccination_status, reviewed_at, vaccination_cert_url, owner_id")
    .eq("vaccination_status", "rejected")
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
        <h1 className="font-serif text-2xl font-medium tracking-tight text-ink">Rejected cats</h1>
        <p className="mt-0.5 text-sm text-muted">
          Certificates that were rejected. Owners can edit the cat and upload a replacement
          certificate, which re-queues it for review.
        </p>
      </div>

      {list.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border-strong bg-surface px-6 py-12 text-center">
          <h3 className="text-base font-medium text-ink">No rejected certificates</h3>
          <p className="mt-1 text-sm text-muted">
            Certificates you reject will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {list.map((cat) => (
            <div
              key={cat.id}
              className="rounded-lg border border-border border-l-2 border-l-danger bg-surface p-4"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-surface-alt">
                  {cat.photo_url ? (
                    <Image src={cat.photo_url} alt={cat.name} fill sizes="64px" className="object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-muted-2">
                      <CatMarkIcon className="h-5 w-5" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-ink">{cat.name}</p>
                    <VerificationBadge status={cat.vaccination_status} />
                  </div>
                  <p className="mt-0.5 text-sm text-muted">
                    {cat.breed} · {cat.sex === "male" ? "Male" : "Female"} · {cat.city}, {cat.state}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">
                    Owner: {ownerMap.get(cat.owner_id)?.full_name ?? "Unknown"}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-2">
                    Rejected{" "}
                    {cat.reviewed_at
                      ? new Date(cat.reviewed_at).toLocaleDateString("en-MY", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })
                      : "—"}
                    {cat.vaccination_cert_url ? " · Certificate on file" : " · No certificate on file"}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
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
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
