import Link from "next/link";
import Image from "next/image";
import { requireAdmin } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";
import { VerificationBadge } from "@/components/status-badge";
import { CatMarkIcon } from "@/components/icons";

export const instant = false;

export default async function AdminHistoryPage() {
  await requireAdmin();
  const supabase = await createClient();

  // History is derived from existing columns only: cats that have been
  // reviewed (reviewed_at set), joined with the admin who reviewed them
  // via reviewed_by. No new audit tables or fields are introduced.
  const { data: reviewed } = await supabase
    .from("cats")
    .select("id, name, breed, photo_url, vaccination_status, reviewed_at, reviewed_by, vaccination_cert_url")
    .not("reviewed_at", "is", null)
    .order("reviewed_at", { ascending: false });

  const reviewerIds = [...new Set((reviewed ?? []).map((cat) => cat.reviewed_by).filter(Boolean))] as string[];
  const { data: reviewers } = reviewerIds.length
    ? await supabase.from("profiles").select("id, full_name").in("id", reviewerIds)
    : { data: [] as never[] };
  const reviewerMap = new Map((reviewers ?? []).map((r) => [r.id, r]));

  const list = reviewed ?? [];

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-serif text-2xl font-medium tracking-tight text-ink">Verification history</h1>
        <p className="mt-0.5 text-sm text-muted">
          Past verification decisions, from the cats table&apos;s review records.
        </p>
      </div>

      {list.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border-strong bg-surface px-6 py-12 text-center">
          <h3 className="text-base font-medium text-ink">No verification history yet</h3>
          <p className="mt-1 text-sm text-muted">
            Verify or reject a certificate and the decision will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-alt/50 text-xs font-medium uppercase tracking-[0.08em] text-muted">
                <th className="px-4 py-3">Cat</th>
                <th className="px-4 py-3">Breed</th>
                <th className="px-4 py-3">Decision</th>
                <th className="hidden px-4 py-3 md:table-cell">Reviewed by</th>
                <th className="px-4 py-3">Reviewed at</th>
                <th className="hidden px-4 py-3 lg:table-cell">Certificate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {list.map((cat) => (
                <tr key={cat.id} className="transition-colors hover:bg-surface-alt/50">
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/verifications/${cat.id}`}
                      className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
                      <span className="font-medium text-ink hover:underline">{cat.name}</span>
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted">{cat.breed}</td>
                  <td className="px-4 py-3">
                    <VerificationBadge status={cat.vaccination_status} />
                  </td>
                  <td className="hidden px-4 py-3 text-ink md:table-cell">
                    {cat.reviewed_by ? (reviewerMap.get(cat.reviewed_by)?.full_name ?? "Admin") : "—"}
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {new Date(cat.reviewed_at!).toLocaleString("en-MY", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </td>
                  <td className="hidden px-4 py-3 text-xs text-muted-2 lg:table-cell">
                    {cat.vaccination_cert_url ? "On file" : "Not on file"}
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
