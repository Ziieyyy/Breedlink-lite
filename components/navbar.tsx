import Link from "next/link";
import { logout } from "@/lib/auth/actions";
import { RequestNotifications } from "@/components/request-notifications";
import { VerificationNotifications } from "@/components/verification-notifications";

type NavbarProps = {
  email?: string;
  isAdmin?: boolean;
  userId?: string;
};

export function Navbar({ email, isAdmin, userId }: NavbarProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-[#e3ddd3] bg-[#f7f4ef]/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold text-[#1f2933]">
          <span aria-hidden className="text-xl">🐱</span>
          <span className="hidden sm:inline">BreedLink</span>
        </Link>

        <div className="flex items-center gap-0.5 text-xs sm:gap-2 sm:text-sm">
          <Link
            href="/dashboard"
            className="whitespace-nowrap rounded-md px-2 py-1.5 text-[#4b5563] hover:bg-[#ece7de] sm:px-3"
          >
            My Cats
          </Link>
          <Link
            href="/discover"
            className="whitespace-nowrap rounded-md px-2 py-1.5 text-[#4b5563] hover:bg-[#ece7de] sm:px-3"
          >
            Discover
          </Link>
          <Link
            href="/requests"
            className="relative whitespace-nowrap rounded-md px-2 py-1.5 text-[#4b5563] hover:bg-[#ece7de] sm:px-3"
          >
            Requests
            {userId ? <RequestNotifications userId={userId} /> : null}
          </Link>
          {isAdmin ? (
          <Link
            href="/admin/verifications"
            className="relative whitespace-nowrap rounded-md px-2 py-1.5 font-medium text-[#7c5cfc] hover:bg-[#ece7de] sm:px-3"
          >
            Verify
            {isAdmin ? <VerificationNotifications /> : null}
          </Link>
          ) : null}

          {email ? (
            <form action={logout} className="ml-1 flex items-center gap-2 border-l border-[#e3ddd3] pl-3">
              <span className="hidden max-w-40 truncate text-xs text-[#8a929c] lg:inline">{email}</span>
              <button
                type="submit"
                className="whitespace-nowrap rounded-md border border-[#d6cfc3] bg-white px-2.5 py-1.5 text-xs text-[#4b5563] hover:bg-[#f1ede5] sm:px-3 sm:text-sm"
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
