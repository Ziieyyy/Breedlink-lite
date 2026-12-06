import { redirect } from "next/navigation";
import { saveOnboarding } from "@/lib/auth/actions";
import { getSession } from "@/lib/auth/guards";

type OnboardingPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export const instant = false;

export default async function OnboardingPage({ searchParams }: OnboardingPageProps) {
  const session = await getSession();
  if (!session) redirect("/login");

  const params = await searchParams;
  const existing = session.profile ?? undefined;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f4ef] px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <h1 className="text-xl font-semibold text-[#1f2933]">Welcome to BreedLink</h1>
          <p className="mt-1 text-sm text-[#6b7480]">
            Tell owners who you are — contact details are only shared after an accepted match.
          </p>
        </div>

        <div className="rounded-2xl border border-[#e3ddd3] bg-white p-6 shadow-sm sm:p-8">
          {params.error ? (
            <p className="mb-4 rounded-lg border border-[#f3c6c6] bg-[#fdf1f1] px-3 py-2 text-sm text-[#991b1b]">
              {params.error}
            </p>
          ) : null}

          <form action={saveOnboarding} className="space-y-4">
            <div>
              <label htmlFor="full_name" className="mb-1 block text-sm font-medium text-[#1f2933]">
                Full name
              </label>
              <input
                id="full_name"
                name="full_name"
                type="text"
                required
                defaultValue={existing?.full_name ?? ""}
                autoComplete="name"
                className="w-full rounded-lg border border-[#d6cfc3] bg-white px-3 py-2 text-sm focus:border-[#7c5cfc] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="phone" className="mb-1 block text-sm font-medium text-[#1f2933]">
                Phone number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                defaultValue={existing?.phone ?? ""}
                placeholder="+60 12-345 6789"
                autoComplete="tel"
                className="w-full rounded-lg border border-[#d6cfc3] bg-white px-3 py-2 text-sm focus:border-[#7c5cfc] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="university" className="mb-1 block text-sm font-medium text-[#1f2933]">
                University
              </label>
              <input
                id="university"
                name="university"
                type="text"
                required
                defaultValue={existing?.university ?? ""}
                placeholder="e.g. Universiti Kebangsaan Malaysia"
                className="w-full rounded-lg border border-[#d6cfc3] bg-white px-3 py-2 text-sm focus:border-[#7c5cfc] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-[#1f2933] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#34404d]"
            >
              Save and continue
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
