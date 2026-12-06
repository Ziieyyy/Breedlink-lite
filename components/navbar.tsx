import Link from "next/link";
import { logout } from "@/lib/auth/actions";

type NavbarProps = {
  email?: string;
  isAdmin?: boolean;
};

export function Navbar({ email, isAdmin }: NavbarProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-[#e3ddd3] bg-[#f7f4ef]/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold text-[#1f2933]">
          <span aria-hidden className="text-xl">🐱</span>
          <span>BreedLink</span>
        </Link>

        <div className="flex items-center gap-1 text-sm sm:gap-2">
          <Link
            href="/dashboard"
            className="rounded-md px-2.5 py-1.5 text-[#4b5563] hover:bg-[#ece7de] sm:px-3"
          >
            My Cats
          </Link>
          <Link
            href="/discover"
            className="rounded-md px-2.5 py-1.5 text-[#4b5563] hover:bg-[#ece7de] sm:px-3"
          >
            Discover
          </Link>
          <Link
            href="/requests"
            className="rounded-md px-2.5 py-1.5 text-[#4b5563] hover:bg-[#ece7de] sm:px-3"
          >
            Requests
          </Link>
          {isAdmin ? (
            <Link
              href="/admin/verifications"
              className="rounded-md px-2.5 py-1.5 font-medium text-[#7c5cfc] hover:bg-[#ece7de] sm:px-3"
            >
              Verify
            </Link>
          ) : null}

          {email ? (
            <form action={logout} className="ml-1 flex items-center gap-2 border-l border-[#e3ddd3] pl-3">
              <span className="hidden max-w-40 truncate text-xs text-[#8a929c] sm:inline">{email}</span>
              <button
                type="submit"
                className="rounded-md border border-[#d6cfc3] bg-white px-3 py-1.5 text-sm text-[#4b5563] hover:bg-[#f1ede5]"
              >
                Sign out
              </button>
            </form>
          ) : null}
        </div>
      </nav>
    </header>
  );
}
