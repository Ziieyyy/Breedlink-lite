import Link from "next/link";
import { redirect } from "next/navigation";
import { login, signup } from "@/lib/auth/actions";
import { getSession } from "@/lib/auth/guards";

type LoginPageProps = {
  searchParams: Promise<{ mode?: string; error?: string; next?: string }>;
};

export const instant = false;

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const session = await getSession();
  if (session) redirect("/dashboard");

  const params = await searchParams;
  const isSignup = params.mode === "signup";
  const error = params.error;
  const nextPath = params.next ?? "/dashboard";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f4ef] px-4 py-10">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-6 flex items-center justify-center gap-2 text-lg font-semibold text-[#1f2933]">
          <span aria-hidden>🐱</span> BreedLink
        </Link>

        <div className="rounded-2xl border border-[#e3ddd3] bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 grid grid-cols-2 gap-1 rounded-lg bg-[#f1ede5] p-1">
            <Link
              href={nextPath !== "/dashboard" ? `/login?next=${encodeURIComponent(nextPath)}` : "/login"}
              replace
              className={`rounded-md px-3 py-2 text-center text-sm font-medium ${
                !isSignup ? "bg-white text-[#1f2933] shadow-sm" : "text-[#6b7480]"
              }`}
            >
              Log in
            </Link>
            <Link
              href={
                nextPath !== "/dashboard"
                  ? `/login?mode=signup&next=${encodeURIComponent(nextPath)}`
                  : "/login?mode=signup"
              }
              replace
              className={`rounded-md px-3 py-2 text-center text-sm font-medium ${
                isSignup ? "bg-white text-[#1f2933] shadow-sm" : "text-[#6b7480]"
              }`}
            >
              Sign up
            </Link>
          </div>

          {error ? (
            <p className="mb-4 rounded-lg border border-[#f3c6c6] bg-[#fdf1f1] px-3 py-2 text-sm text-[#991b1b]">
              {error}
            </p>
          ) : null}

          {isSignup ? (
            <form action={signup} className="space-y-4">
              <div>
                <label htmlFor="full_name" className="mb-1 block text-sm font-medium text-[#1f2933]">
                  Full name
                </label>
                <input
                  id="full_name"
                  name="full_name"
                  type="text"
                  required
                  autoComplete="name"
                  className="w-full rounded-lg border border-[#d6cfc3] bg-white px-3 py-2 text-sm focus:border-[#7c5cfc] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium text-[#1f2933]">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full rounded-lg border border-[#d6cfc3] bg-white px-3 py-2 text-sm focus:border-[#7c5cfc] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="password" className="mb-1 block text-sm font-medium text-[#1f2933]">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className="w-full rounded-lg border border-[#d6cfc3] bg-white px-3 py-2 text-sm focus:border-[#7c5cfc] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="confirm_password" className="mb-1 block text-sm font-medium text-[#1f2933]">
                  Confirm password
                </label>
                <input
                  id="confirm_password"
                  name="confirm_password"
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className="w-full rounded-lg border border-[#d6cfc3] bg-white px-3 py-2 text-sm focus:border-[#7c5cfc] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[#1f2933] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#34404d]"
              >
                Create account
              </button>
            </form>
          ) : (
            <form action={login} className="space-y-4">
              <input type="hidden" name="next" value={nextPath} />
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium text-[#1f2933]">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full rounded-lg border border-[#d6cfc3] bg-white px-3 py-2 text-sm focus:border-[#7c5cfc] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="password" className="mb-1 block text-sm font-medium text-[#1f2933]">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  className="w-full rounded-lg border border-[#d6cfc3] bg-white px-3 py-2 text-sm focus:border-[#7c5cfc] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[#1f2933] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#34404d]"
              >
                Log in
              </button>
            </form>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-[#8a929c]">
          Vaccination-verified cat matchmaking for responsible owners.
        </p>
      </div>
    </main>
  );
}
