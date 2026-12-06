import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { reviewCertificateAction } from "@/lib/admin/actions";
import { requireProfile } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className="ml-1 inline h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 3h5a2 2 0 0 1 2 2v5" />
      <path d="M13 3 7.5 8.5" />
      <path d="M10.5 13H5a2 2 0 0 1-2-2V5.5" />
    </svg>
  );
}

export default async function AdminVerificationsPage() {
  const session = await requireProfile();

  if (session.profile?.role !== "admin") {
    return (
      <div className="min-h-screen bg-[#f7f4ef]">
        <Navbar email={session.email} isAdmin={false} userId={session.userId} />

        <main className="mx-auto flex max-w-4xl flex-col items-center px-4 py-16 text-center">
          <span aria-hidden className="mb-3 text-3xl">
            🔒
          </span>
          <h1 className="text-xl font-semibold text-[#1f2933]">Admins only</h1>
          <p className="mt-1 max-w-md text-sm text-[#6b7480]">
            Only BreedLink admins can review vaccination certificates. If you
            believe you should have access, contact the team.
          </p>
        </main>
      </div>
    );
  }

  const supabase = await createClient();

  const { data: pendingCats } = await supabase
    .from("cats")
    .select("*")
    .eq("vaccination_status", "pending")
    .eq("is_active", true)
    .order("created_at", { ascending: true });

  const ownerIds = [...new Set((pendingCats ?? []).map((cat) => cat.owner_id))];
  const { data: owners } = ownerIds.length
    ? await supabase.from("profiles").select("id, full_name, university").in("id", ownerIds)
    : { data: [] as never[] };
  const ownerMap = new Map((owners ?? []).map((owner) => [owner.id, owner]));

  // Certificates live in a private bucket — generate 5-minute signed URLs.
  const catsWithCerts = await Promise.all(
    (pendingCats ?? []).map(async (cat) => {
      let certUrl: string | null = null;
      if (cat.vaccination_cert_url) {
        const { data } = await supabase.storage
          .from("vaccination-certs")
          .createSignedUrl(cat.vaccination_cert_url, 300);
        certUrl = data?.signedUrl ?? null;
      }
      return { cat, certUrl };
    }),
  );

  return (
    <div className="min-h-screen bg-[#f7f4ef]">
      <Navbar email={session.email} isAdmin userId={session.userId} />

      <main className="mx-auto max-w-4xl px-4 py-8">
        <h1 className="text-xl font-semibold text-[#1f2933]">Verification queue</h1>
        <p className="mt-1 text-sm text-[#6b7480]">
          Review each vaccination certificate. Verified cats become visible in Discover.
        </p>

        {catsWithCerts.length === 0 ? (
          <div className="mt-6 flex flex-col items-center rounded-xl border border-dashed border-[#d6cfc3] bg-white px-6 py-12 text-center">
            <span aria-hidden className="mb-3 text-3xl">
              ✅
            </span>
            <h3 className="text-base font-semibold text-[#1f2933]">Queue is empty</h3>
            <p className="mt-1 max-w-sm text-sm text-[#6b7480]">
              No pending certificates right now. New uploads appear here as owners submit them.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {catsWithCerts.map(({ cat, certUrl }) => {
              const owner = ownerMap.get(cat.owner_id);
              return (
                <div key={cat.id} className="rounded-xl border border-[#e3ddd3] bg-white p-4">
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-lg bg-[#efe9df]">
                      {cat.photo_url ? (
                        <Image src={cat.photo_url} alt={cat.name} fill sizes="112px" className="object-cover" />
                      ) : (
                        <div className="flex h-full items-center justify-center text-3xl">🐱</div>
                      )}
                    </div>

                    <div className="flex-1">
                      <h2 className="font-semibold text-[#1f2933]">{cat.name}</h2>
                      <p className="text-sm text-[#6b7480]">
                        {cat.breed} · {cat.sex === "male" ? "Male" : "Female"} · {cat.city}, {cat.state}
                      </p>
                      <p className="mt-1 text-sm text-[#6b7480]">
                        Owner: {owner?.full_name || "Unknown"}
                        {owner?.university ? ` · ${owner.university}` : ""}
                      </p>
                      {cat.description ? (
                        <p className="mt-2 line-clamp-2 text-sm text-[#6b7480]">{cat.description}</p>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#ece7de] pt-4">
                    <a
                      href={certUrl ?? "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`rounded-lg border px-4 py-2 text-sm font-medium ${
                        certUrl
                          ? "border-[#7c5cfc] bg-white text-[#7c5cfc] hover:bg-[#f5f2fe]"
                          : "pointer-events-none border-[#d6cfc3] bg-[#f6f3ec] text-[#8a929c]"
                      }`}
                    >
                      View certificate
                      <ExternalLinkIcon />
                    </a>

                    <form action={reviewCertificateAction} className="flex gap-2">
                      <input type="hidden" name="cat_id" value={cat.id} />
                      <input type="hidden" name="decision" value="verified" />
                      <button
                        type="submit"
                        className="rounded-lg bg-[#06603a] px-4 py-2 text-sm font-medium text-white hover:bg-[#05492e]"
                      >
                        Verify
                      </button>
                    </form>
                    <form action={reviewCertificateAction} className="flex gap-2">
                      <input type="hidden" name="cat_id" value={cat.id} />
                      <input type="hidden" name="decision" value="rejected" />
                      <button
                        type="submit"
                        className="rounded-lg border border-[#f3c6c6] bg-white px-4 py-2 text-sm font-medium text-[#991b1b] hover:bg-[#fdf6f6]"
                      >
                        Reject
                      </button>
                    </form>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
