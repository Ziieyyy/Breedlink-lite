import Link from "next/link";
import { redirect } from "next/navigation";
import { login, signup } from "@/lib/auth/actions";
import { getSession } from "@/lib/auth/guards";
import { CatMarkIcon } from "@/components/icons";

type LoginPageProps = {
  searchParams: Promise<{ mode?: string; error?: string; next?: string }>;
};

export const instant = false;

const inputClass =
  "w-full rounded-md border border-border-strong bg-surface px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30";

const labelClass = "mb-1 block text-sm font-medium text-ink";

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const session = await getSession();
  if (session) {
    redirect(session.profile?.role === "admin" ? "/admin/overview" : "/dashboard");
  }

  const params = await searchParams;
  const isSignup = params.mode === "signup";
  const error = params.error;
  const nextPath = params.next ?? "/dashboard";

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-6 flex items-center justify-center gap-2 font-serif text-base font-semibold tracking-tight text-ink"
        >
          <span className="grid h-7 w-7 place-items-center rounded-md bg-ink text-surface">
            <CatMarkIcon className="h-4 w-4" />
          </span>
          BreedLink
        </Link>

        <div className="rounded-lg border border-border bg-surface p-6 sm:p-8">
          <div className="mb-6 grid grid-cols-2 gap-1 rounded-md bg-surface-alt p-1">
            <Link
              href={nextPath !== "/dashboard" ? `/login?next=${encodeURIComponent(nextPath)}` : "/login"}
              replace
              aria-current={!isSignup ? "page" : undefined}
              className={`rounded px-3 py-2 text-center text-sm font-medium transition-colors ${
                !isSignup ? "bg-surface text-ink" : "text-muted hover:text-ink"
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
              aria-current={isSignup ? "page" : undefined}
              className={`rounded px-3 py-2 text-center text-sm font-medium transition-colors ${
                isSignup ? "bg-surface text-ink" : "text-muted hover:text-ink"
              }`}
            >
              Sign up
            </Link>
          </div>

          {error ? (
            <p
              role="alert"
              className="mb-4 rounded-md border border-danger/20 bg-danger-bg px-3 py-2 text-sm text-danger"
            >
              {error}
            </p>
          ) : null}

          {isSignup ? (
            <form action={signup} className="space-y-4">
              <div>
                <label htmlFor="full_name" className={labelClass}>
                  Full name
                </label>
                <input
                  id="full_name"
                  name="full_name"
                  type="text"
                  required
                  autoComplete="name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="password" className={labelClass}>
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="confirm_password" className={labelClass}>
                  Confirm password
                </label>
                <input
                  id="confirm_password"
                  name="confirm_password"
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className={inputClass}
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Create account
              </button>
            </form>
          ) : (
            <form action={login} className="space-y-4">
              <input type="hidden" name="next" value={nextPath} />
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="password" className={labelClass}>
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  className={inputClass}
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Log in
              </button>
            </form>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-muted-2">
          Vaccination-verified cat matchmaking for responsible owners.
        </p>
      </div>
    </main>
  );
}
