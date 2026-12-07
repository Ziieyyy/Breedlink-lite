import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { CatCard } from "@/components/cat-card";
import { requireProfile } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";
import { computeMatchScore } from "@/lib/match-score";
import { BREEDS, STATES } from "@/lib/cats/constants";
import { SearchIcon } from "@/components/icons";

export const instant = false;

type DiscoverPageProps = {
  searchParams: Promise<{ breed?: string; sex?: string; state?: string; cat?: string }>;
};

const selectClass =
  "rounded-md border border-border-strong bg-surface px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none";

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

  const selectableCats = myCats ?? [];
  const selectedCatId = params.cat ?? "";
  const viewerCat =
    selectableCats.find((cat) => cat.id === selectedCatId) ?? selectableCats[0] ?? null;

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
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar email={session.email} userId={session.userId} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
        <div>
          <h1 className="font-serif text-2xl font-medium tracking-tight text-ink">Discover verified cats</h1>
          <p className="mt-0.5 text-sm text-muted">
            Every cat here has an admin-verified vaccination certificate.
          </p>
        </div>

        {!viewerCat ? (
          <p className="mt-4 rounded-md border border-warning/25 bg-warning-bg px-4 py-3 text-sm text-warning">
            Add one of your cats to see compatibility scores.{" "}
            <Link href="/cats/new" className="font-medium underline">
              Add a cat
            </Link>
          </p>
        ) : null}

        <form method="get" className="mt-6 flex flex-wrap items-end gap-3 border-y border-border py-4">
          {selectableCats.length > 1 ? (
            <div>
              <label htmlFor="cat" className="mb-1 block text-xs font-medium text-muted">
                Matching for
              </label>
              <select
                id="cat"
                name="cat"
                defaultValue={viewerCat?.id ?? ""}
                className={selectClass}
                aria-label="Choose which of your cats to match"
              >
                {selectableCats.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name} ({cat.breed})
                  </option>
                ))}
              </select>
            </div>
          ) : null}
          <div>
            <label htmlFor="breed" className="mb-1 block text-xs font-medium text-muted">
              Breed
            </label>
            <select id="breed" name="breed" defaultValue={params.breed ?? ""} className={selectClass}>
              <option value="">All breeds</option>
              {BREEDS.map((breed) => (
                <option key={breed} value={breed}>
                  {breed}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="sex" className="mb-1 block text-xs font-medium text-muted">
              Sex
            </label>
            <select id="sex" name="sex" defaultValue={params.sex ?? ""} className={selectClass}>
              <option value="">Any</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          <div>
            <label htmlFor="state" className="mb-1 block text-xs font-medium text-muted">
              State
            </label>
            <select id="state" name="state" defaultValue={params.state ?? ""} className={selectClass}>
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
            className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Filter
          </button>
          {params.breed || params.sex || params.state || params.cat ? (
            <Link
              href="/discover"
              className="pb-2 text-sm font-medium text-accent-hover hover:underline"
            >
              Clear
            </Link>
          ) : null}
        </form>

        <p className="mt-4 text-sm text-muted-2">
          {viewerCat ? `Matching for ${viewerCat.name} — ` : ""}
          {scored.length} {scored.length === 1 ? "cat" : "cats"}
        </p>

        <div className="mt-4">
          {scored.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {scored.map(({ cat, score, reasons }) => (
                <CatCard key={cat.id} cat={cat} score={viewerCat ? score : undefined} reasons={reasons} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-lg border border-dashed border-border-strong bg-surface px-6 py-12 text-center">
              <SearchIcon className="mb-3 h-6 w-6 text-muted-2" />
              <h3 className="text-base font-medium text-ink">No cats match these filters</h3>
              <p className="mt-1 max-w-sm text-sm leading-6 text-muted">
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
