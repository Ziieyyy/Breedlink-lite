import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { CatCard } from "@/components/cat-card";
import { requireProfile } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";
import { computeMatchScore } from "@/lib/match-score";
import { BREEDS, STATES } from "@/lib/cats/constants";

export const instant = false;

type DiscoverPageProps = {
  searchParams: Promise<{ breed?: string; sex?: string; state?: string; cat?: string }>;
};

export default async function DiscoverPage({ searchParams }: DiscoverPageProps) {
  const session = await requireProfile();
  const params = await searchParams;

  const supabase = await createClient();
  const { data: myCats } = await supabase
    .from("cats")
    .select("*")
    .eq("owner_id", session.userId)
    .eq("is_active", true)
    .order("created_at", { ascending: true });

  const viewerCat =
    myCats?.find((cat) => cat.id === params.cat) ?? myCats?.[0] ?? null;

  let query = supabase
    .from("cats")
    .select("*")
    .eq("vaccination_status", "verified")
    .eq("is_active", true)
    .neq("owner_id", session.userId);

  if (params.breed) query = query.eq("breed", params.breed);
  if (params.sex === "male" || params.sex === "female") query = query.eq("sex", params.sex);
  if (params.state) query = query.eq("state", params.state);

  const { data: cats } = await query.order("created_at", { ascending: false });

  const scored = (cats ?? []).map((cat) => ({
    cat,
    ...(viewerCat ? computeMatchScore(viewerCat, cat) : {}),
  }));
  scored.sort((a, b) => (b.score ?? 0) - (a.score ?? 0) || a.cat.name.localeCompare(b.cat.name));

  return (
    <div className="min-h-screen bg-[#f7f4ef]">
      <Navbar email={session.email} isAdmin={session.profile?.role === "admin"} userId={session.userId} />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-xl font-semibold text-[#1f2933]">Discover verified cats</h1>
        <p className="mt-1 text-sm text-[#6b7480]">
          Every cat here has an admin-verified vaccination certificate.
        </p>

        {!viewerCat ? (
          <p className="mt-4 rounded-lg border border-[#fde68a] bg-[#fef9e7] px-4 py-3 text-sm text-[#92600a]">
            Add one of your cats to see compatibility scores.{" "}
            <Link href="/cats/new" className="font-medium underline">
              Add a cat
            </Link>
          </p>
        ) : null}

        <form method="get" className="mt-6 flex flex-wrap items-end gap-3">
          {myCats && myCats.length > 1 ? (
            <div>
              <label htmlFor="cat" className="mb-1 block text-xs font-medium text-[#6b7480]">
                Matching for
              </label>
              <select
                id="cat"
                name="cat"
                defaultValue={viewerCat.id}
                className="rounded-lg border border-[#d6cfc3] bg-white px-3 py-2 text-sm"
              >
                {myCats.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          ) : null}
          <div>
            <label htmlFor="breed" className="mb-1 block text-xs font-medium text-[#6b7480]">
              Breed
            </label>
            <select
              id="breed"
              name="breed"
              defaultValue={params.breed ?? ""}
              className="rounded-lg border border-[#d6cfc3] bg-white px-3 py-2 text-sm"
            >
              <option value="">All breeds</option>
              {BREEDS.map((breed) => (
                <option key={breed} value={breed}>
                  {breed}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="sex" className="mb-1 block text-xs font-medium text-[#6b7480]">
              Sex
            </label>
            <select
              id="sex"
              name="sex"
              defaultValue={params.sex ?? ""}
              className="rounded-lg border border-[#d6cfc3] bg-white px-3 py-2 text-sm"
            >
              <option value="">Any</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          <div>
            <label htmlFor="state" className="mb-1 block text-xs font-medium text-[#6b7480]">
              State
            </label>
            <select
              id="state"
              name="state"
              defaultValue={params.state ?? ""}
              className="rounded-lg border border-[#d6cfc3] bg-white px-3 py-2 text-sm"
            >
              <option value="">All states</option>
              {STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="rounded-lg bg-[#1f2933] px-4 py-2 text-sm font-medium text-white hover:bg-[#34404d]"
          >
            Filter
          </button>
          {params.breed || params.sex || params.state ? (
            <Link href="/discover" className="text-sm text-[#7c5cfc]">
              Clear
            </Link>
          ) : null}
        </form>

        <div className="mt-6">
          {scored.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {scored.map(({ cat, score, reasons }) => (
                <CatCard key={cat.id} cat={cat} score={viewerCat ? score : undefined} reasons={reasons} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-xl border border-dashed border-[#d6cfc3] bg-white px-6 py-12 text-center">
              <span aria-hidden className="mb-3 text-3xl">
                🔍
              </span>
              <h3 className="text-base font-semibold text-[#1f2933]">No cats match these filters</h3>
              <p className="mt-1 max-w-sm text-sm text-[#6b7480]">
                Try widening the breed or state filter — new verified cats appear here as admins
                review certificates.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
