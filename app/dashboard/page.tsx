import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { EmptyState } from "@/components/empty-state";
import { VerificationBadge, RequestBadge } from "@/components/status-badge";
import { requireProfile } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

export default async function DashboardPage() {
  const session = await requireProfile();
  const supabase = await createClient();

  const [{ data: cats }, { data: requests }] = await Promise.all([
    supabase.from("cats").select("*").eq("owner_id", session.userId).order("created_at", { ascending: false }),
    supabase
      .from("match_requests")
      .select("id, from_cat_id, to_cat_id, status, created_at, message")
      .or(`from_owner_id.eq.${session.userId},to_owner_id.eq.${session.userId}`)
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  return (
    <div className="min-h-screen bg-[#f7f4ef]">
      <Navbar email={session.email} isAdmin={session.profile?.role === "admin"} userId={session.userId} />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold text-[#1f2933]">My cats</h1>
            <p className="mt-0.5 text-sm text-[#6b7480]">
              Only vaccination-verified cats appear in Discover.
            </p>
          </div>
          <Link
            href="/cats/new"
            className="rounded-lg bg-[#1f2933] px-4 py-2 text-sm font-medium text-white hover:bg-[#34404d]"
          >
            + Add cat
          </Link>
        </div>

        {cats && cats.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cats.map((cat) => (
              <Link
                key={cat.id}
                href={`/cats/${cat.id}`}
                className="group rounded-xl border border-[#e3ddd3] bg-white p-4 transition-shadow hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-semibold text-[#1f2933] group-hover:underline">{cat.name}</h2>
                    <p className="text-sm text-[#6b7480]">
                      {cat.breed} · {cat.sex === "male" ? "Male" : "Female"}
                    </p>
                  </div>
                  <VerificationBadge status={cat.vaccination_status} />
                </div>
                <p className="mt-2 text-sm text-[#6b7480]">
                  {cat.city}, {cat.state}
                </p>
                {cat.vaccination_status === "rejected" ? (
                  <p className="mt-2 text-xs text-[#991b1b]">
                    Certificate was rejected — edit the cat to upload a new one.
                  </p>
                ) : null}
              </Link>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No cats yet"
            description="Create your first cat profile and upload a vaccination certificate to start matching."
            href="/cats/new"
            ctaLabel="Add your cat"
          />
        )}

        <h2 className="mb-3 mt-10 text-lg font-semibold text-[#1f2933]">Recent requests</h2>
        {requests && requests.length > 0 ? (
          <div className="divide-y divide-[#ece7de] overflow-hidden rounded-xl border border-[#e3ddd3] bg-white">
            {requests.map((request) => (
              <Link
                key={request.id}
                href="/requests"
                className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#faf8f4]"
              >
                <p className="line-clamp-1 text-sm text-[#1f2933]">
                  {request.message || "Match request"}
                </p>
                <RequestBadge status={request.status} />
              </Link>
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-[#d6cfc3] bg-white px-4 py-8 text-center text-sm text-[#6b7480]">
            No match requests yet.{" "}
            <Link href="/discover" className="text-[#7c5cfc] underline">
              Browse Discover
            </Link>{" "}
            to find a match for your cat.
          </p>
        )}
      </main>
    </div>
  );
}
