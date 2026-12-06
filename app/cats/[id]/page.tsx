import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { VerificationBadge } from "@/components/status-badge";
import { MatchRequestForm } from "@/components/match-request-form";
import { deactivateCatAction } from "@/lib/cats/actions";
import { getSession } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";
import { calculateAge } from "@/lib/cat-utils";
import { computeMatchScore } from "@/lib/match-score";

export const instant = false;

type CatDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function CatDetailPage({ params }: CatDetailPageProps) {
  const { id } = await params;
  const session = await getSession();
  const supabase = await createClient();

  const { data: cat } = await supabase.from("cats").select("*").eq("id", id).single();
  if (!cat) notFound();

  const isOwner = session?.userId === cat.owner_id;
  const isAdmin = session?.profile?.role === "admin";
  const publicPhoto = cat.photo_url;

  let viewerCat = null;
  let myActiveCats = [];
  if (session && !isOwner) {
    const { data: myCats } = await supabase
      .from("cats")
      .select("*")
      .eq("owner_id", session.userId)
      .eq("is_active", true)
      .order("created_at", { ascending: true });
    myActiveCats = myCats ?? [];
    viewerCat = myActiveCats[0] ?? null;
  }

  const match = viewerCat ? computeMatchScore(viewerCat, cat) : null;
  const age = cat.birth_date ? await calculateAge(cat.birth_date) : null;
  const canRequest =
    session &&
    !isOwner &&
    cat.vaccination_status === "verified" &&
    cat.is_active &&
    myActiveCats.length > 0;

  return (
    <div className="min-h-screen bg-[#f7f4ef]">
      {session ? (
        <Navbar email={session.email} isAdmin={isAdmin} userId={session.userId} />
      ) : (
        <header className="border-b border-[#e3ddd3] bg-[#f7f4ef]/95">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-2 font-semibold text-[#1f2933]">
              <span aria-hidden>🐱</span> BreedLink
            </Link>
            <Link href="/login" className="text-sm font-medium text-[#7c5cfc]">
              Log in to send a match request
            </Link>
          </div>
        </header>
      )}

      <main className="mx-auto max-w-4xl px-4 py-8">
        <Link href={isOwner ? "/dashboard" : "/discover"} className="mb-4 inline-block text-sm text-[#7c5cfc]">
          ← Back
        </Link>

        <div className="grid gap-6 rounded-2xl border border-[#e3ddd3] bg-white p-6 shadow-sm sm:grid-cols-[220px_1fr]">
          <div>
            <div className="relative aspect-square overflow-hidden rounded-xl bg-[#efe9df]">
              {publicPhoto ? (
                <Image src={publicPhoto} alt={cat.name} fill sizes="220px" className="object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-4xl">🐱</div>
              )}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <VerificationBadge status={cat.vaccination_status} />
              {!cat.is_active ? (
                <span className="rounded-full bg-[#ece7de] px-2.5 py-0.5 text-xs font-medium text-[#5b6470]">
                  Inactive
                </span>
              ) : null}
            </div>
          </div>

          <div>
            <h1 className="text-2xl font-semibold text-[#1f2933]">{cat.name}</h1>
            <p className="mt-1 text-sm text-[#6b7480]">
              {cat.breed} · {cat.sex === "male" ? "Male" : "Female"}
              {age ? ` · ${age}` : ""}
            </p>
            <p className="mt-0.5 text-sm text-[#6b7480]">
              {cat.city}, {cat.state}
            </p>

            {cat.description ? (
              <p className="mt-4 whitespace-pre-line text-sm leading-6 text-[#4b5563]">{cat.description}</p>
            ) : null}

            {match ? (
              <div className="mt-5 rounded-xl bg-[#f6f3ec] p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-[#1f2933]">
                    Compatibility with {viewerCat!.name}
                  </span>
                  <span className="font-semibold text-[#1f2933]">{match.score}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-[#e7e0d5]">
                  <div className="h-2 rounded-full bg-[#1f2933]" style={{ width: `${match.score}%` }} />
                </div>
                {match.reasons.length > 0 ? (
                  <p className="mt-2 text-xs text-[#6b7480]">{match.reasons.join(" · ")}</p>
                ) : (
                  <p className="mt-2 text-xs text-[#6b7480]">
                    Different breed and location — a lower, but still possible, match.
                  </p>
                )}
              </div>
            ) : null}

            {canRequest ? (
              <div className="mt-5">
                <MatchRequestForm toCatId={cat.id} myCats={myActiveCats} />
              </div>
            ) : null}

            {session && !isOwner && !canRequest && myActiveCats.length === 0 ? (
              <p className="mt-5 rounded-lg border border-[#fde68a] bg-[#fef9e7] px-3 py-2 text-sm text-[#92600a]">
                Add one of your cats to send a match request.{" "}
                <Link href="/cats/new" className="font-medium underline">
                  Add a cat
                </Link>
              </p>
            ) : null}

            {isOwner ? (
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#ece7de] pt-4">
                <Link
                  href={`/cats/${cat.id}/edit`}
                  className="rounded-lg bg-[#1f2933] px-4 py-2 text-sm font-medium text-white hover:bg-[#34404d]"
                >
                  Edit profile
                </Link>
                {cat.is_active ? (
                  <form action={deactivateCatAction}>
                    <input type="hidden" name="cat_id" value={cat.id} />
                    <button
                      type="submit"
                      className="rounded-lg border border-[#d6cfc3] bg-white px-4 py-2 text-sm font-medium text-[#991b1b] hover:bg-[#fdf6f6]"
                    >
                      Deactivate
                    </button>
                  </form>
                ) : null}
                <p className="text-xs text-[#8a929c]">
                  {cat.vaccination_status === "pending"
                    ? "Waiting for admin verification — hidden from Discover."
                    : cat.vaccination_status === "rejected"
                      ? "Certificate rejected — upload a new one via Edit."
                      : "Verified and visible in Discover."}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </main>
    </div>
  );
}
