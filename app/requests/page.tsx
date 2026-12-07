import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { RequestCard } from "@/components/request-card";
import { requireProfile } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";
import { MailIcon } from "@/components/icons";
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
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar email={session.email} userId={session.userId} />

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">
        <h1 className="font-serif text-2xl font-medium tracking-tight text-ink">Match requests</h1>

        <div className="mt-4 mb-6 grid grid-cols-2 gap-1 rounded-md bg-surface-alt p-1">
          <Link
            href="/requests?tab=received"
            aria-current={tab === "received" ? "page" : undefined}
            className={`rounded px-3 py-2 text-center text-sm font-medium transition-colors ${
              tab === "received" ? "bg-surface text-ink" : "text-muted hover:text-ink"
            }`}
          >
            Received
          </Link>
          <Link
            href="/requests?tab=sent"
            aria-current={tab === "sent" ? "page" : undefined}
            className={`rounded px-3 py-2 text-center text-sm font-medium transition-colors ${
              tab === "sent" ? "bg-surface text-ink" : "text-muted hover:text-ink"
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
          <div className="flex flex-col items-center rounded-lg border border-dashed border-border-strong bg-surface px-6 py-12 text-center">
            <MailIcon className="mb-3 h-6 w-6 text-muted-2" />
            <h3 className="text-base font-medium text-ink">
              {tab === "sent" ? "No requests sent" : "No requests received yet"}
            </h3>
            <p className="mt-1 max-w-sm text-sm leading-6 text-muted">
              {tab === "sent"
                ? "Browse Discover and send a match request for one of your cats."
                : "When another owner sends you a match request, it appears here for you to accept or decline."}
            </p>
            <Link
              href="/discover"
              className="mt-4 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Browse Discover
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
