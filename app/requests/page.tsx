import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { RequestCard } from "@/components/request-card";
import { requireProfile } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";
import type { RequestCat } from "@/components/request-card";

export const instant = false;

type RequestsPageProps = {
  searchParams: Promise<{ tab?: string }>;
};

export default async function RequestsPage({ searchParams }: RequestsPageProps) {
  const session = await requireProfile();
  const params = await searchParams;
  const tab = params.tab === "sent" ? "sent" : "received";

  const supabase = await createClient();
  const { data: requests } = await supabase
    .from("match_requests")
    .select("*")
    .or(`from_owner_id.eq.${session.userId},to_owner_id.eq.${session.userId}`)
    .order("created_at", { ascending: false });

  const all = (requests ?? []).filter((r) =>
    tab === "sent"
      ? r.from_owner_id === session.userId && !r.dismissed_from
      : r.to_owner_id === session.userId && !r.dismissed_to
  );

  // Unverified cats are hidden by RLS, so fetch request cats through the
  // security-definer RPC instead of querying the cats table directly.
  const requestIds = all.map((r) => r.id);
  const { data: requestCats } = requestIds.length
    ? await supabase.rpc("get_request_cats", { p_request_ids: requestIds })
    : { data: [] };
  const catMap = new Map(
    ((requestCats ?? []) as RequestCat[]).map((c) => [c.id as string, c])
  );

  return (
    <div className="min-h-screen bg-[#f7f4ef]">
      <Navbar email={session.email} isAdmin={session.profile?.role === "admin"} userId={session.userId} />

      <main className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="text-xl font-semibold text-[#1f2933]">Match requests</h1>

        <div className="mt-4 mb-6 grid grid-cols-2 gap-1 rounded-lg bg-[#f1ede5] p-1">
          <Link
            href="/requests?tab=received"
            className={`rounded-md px-3 py-2 text-center text-sm font-medium ${
              tab === "received" ? "bg-white text-[#1f2933] shadow-sm" : "text-[#6b7480]"
            }`}
          >
            Received
          </Link>
          <Link
            href="/requests?tab=sent"
            className={`rounded-md px-3 py-2 text-center text-sm font-medium ${
              tab === "sent" ? "bg-white text-[#1f2933] shadow-sm" : "text-[#6b7480]"
            }`}
          >
            Sent
          </Link>
        </div>

        {all.length > 0 ? (
          <div className="space-y-4">
            {all.map((request) => (
              <RequestCard
                key={request.id}
                request={request}
                fromCat={catMap.get(request.from_cat_id) ?? null}
                toCat={catMap.get(request.to_cat_id) ?? null}
                viewerId={session.userId}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center rounded-xl border border-dashed border-[#d6cfc3] bg-white px-6 py-12 text-center">
            <span aria-hidden className="mb-3 text-3xl">
              💌
            </span>
            <h3 className="text-base font-semibold text-[#1f2933]">
              {tab === "sent" ? "No requests sent" : "No requests received yet"}
            </h3>
            <p className="mt-1 max-w-sm text-sm text-[#6b7480]">
              {tab === "sent"
                ? "Browse Discover and send a match request for one of your cats."
                : "When another owner sends you a match request, it appears here for you to accept or decline."}
            </p>
            <Link
              href="/discover"
              className="mt-4 rounded-lg bg-[#1f2933] px-4 py-2 text-sm font-medium text-white hover:bg-[#34404d]"
            >
              Browse Discover
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
