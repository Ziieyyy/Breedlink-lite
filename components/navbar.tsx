import Link from "next/link";
import { logout } from "@/lib/auth/actions";
import { CatMarkIcon } from "@/components/icons";
import { RequestNotifications } from "@/components/request-notifications";

type NavbarProps = {
  email?: string;
  userId?: string;
};

const navLink =
  "rounded-md px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * Customer portal navigation. Admins get a separate sidebar layout under /admin
 * — the "Verify" link intentionally no longer appears here.
 */
export function Navbar({ email, userId }: NavbarProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-surface/95 backdrop-blur">
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5">
        <Link
          href="/dashboard"
          className="flex items-center gap-2.5 font-serif text-base font-semibold tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="grid h-8 w-8 place-items-center rounded-md bg-ink text-surface">
            <CatMarkIcon className="h-5 w-5" />
          </span>
          <span className="hidden sm:inline">BreedLink</span>
        </Link>

        <div className="flex items-center gap-1 lg:absolute lg:left-1/2 lg:-translate-x-1/2">
          <Link href="/dashboard" className={navLink}>
            My Cats
          </Link>
          <Link href="/discover" className={navLink}>
            Discover
          </Link>
          <Link href="/requests" className="inline-flex items-center rounded-md px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            Requests
            {userId ? <RequestNotifications userId={userId} /> : null}
          </Link>
        </div>

        {email ? (
          <form action={logout} className="flex items-center gap-3">
            <span className="hidden max-w-40 truncate text-xs text-muted-2 lg:inline">{email}</span>
            <button
              type="submit"
              className="rounded-md border border-border-strong bg-surface px-3.5 py-1.5 text-sm font-medium text-muted transition-colors hover:border-accent hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Sign out
            </button>
          </form>
        ) : null}
      </nav>
    </header>
  );
}
