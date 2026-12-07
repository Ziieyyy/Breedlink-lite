import Link from "next/link";
import { logout } from "@/lib/auth/actions";
import { requireAdmin } from "@/lib/auth/guards";
import { CatMarkIcon } from "@/components/icons";
import { VerificationNotifications } from "@/components/verification-notifications";

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  // Server-side gate: every /admin/* page renders inside this layout,
  // and requireAdmin() redirects non-admins to /dashboard before any
  // admin UI is returned. RLS still enforces this at the database layer.
  await requireAdmin();

  const navItems = [
    { href: "/admin/overview", label: "Overview" },
    { href: "/admin/verifications", label: "Verification Queue", badge: <VerificationNotifications /> },
    { href: "/admin/verified", label: "Verified Cats" },
    { href: "/admin/rejected", label: "Rejected Cats" },
    { href: "/admin/cats", label: "Cat Management" },
    { href: "/admin/history", label: "Verification History" },
  ];

  return (
    <div className="flex min-h-screen bg-surface">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-background md:flex">
          <div className="flex items-center gap-2.5 border-b border-border px-5 py-4">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-ink text-surface">
              <CatMarkIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-serif text-sm font-semibold leading-tight text-ink">BreedLink</p>
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-accent-hover">
                Admin Portal
              </p>
            </div>
          </div>

          <nav className="flex-1 space-y-0.5 px-3 py-4" aria-label="Admin">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-surface-alt hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {item.label}
                {item.badge ?? null}
              </Link>
            ))}
          </nav>

          <div className="border-t border-border px-3 py-4">
            <form action={logout}>
              <button
                type="submit"
                className="w-full rounded-md border border-border-strong bg-surface px-3 py-2 text-sm font-medium text-muted transition-colors hover:border-danger/40 hover:text-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Sign out
              </button>
            </form>
            <Link
              href="/dashboard"
              className="mt-2 block px-3 py-2 text-center text-xs text-muted-2 transition-colors hover:text-ink"
            >
              Back to customer view
            </Link>
          </div>
        </aside>

        {/* Mobile admin nav */}
        <div className="min-w-0 flex-1">
          <div className="sticky top-0 z-10 border-b border-border bg-surface/95 backdrop-blur md:hidden">
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-md bg-ink text-surface">
                  <CatMarkIcon className="h-4 w-4" />
                </span>
                <p className="font-serif text-sm font-semibold text-ink">
                  BreedLink <span className="text-xs font-sans text-accent-hover">Admin</span>
                </p>
              </div>
              <form action={logout}>
                <button
                  type="submit"
                  className="rounded-md border border-border-strong px-3 py-1.5 text-xs font-medium text-muted"
                >
                  Sign out
                </button>
              </form>
            </div>
            <nav className="flex gap-1 overflow-x-auto px-4 pb-3" aria-label="Admin">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap rounded-md px-3 py-1.5 text-sm text-muted hover:bg-surface-alt hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <main className="min-w-0 flex-1 px-6 py-8 lg:px-10 lg:py-10">{children}</main>
        </div>
    </div>
  );
}
