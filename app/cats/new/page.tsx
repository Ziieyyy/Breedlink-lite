import { Navbar } from "@/components/navbar";
import { CatForm } from "@/components/cat-form";
import { requireProfile } from "@/lib/auth/guards";

export const instant = false;

export default async function NewCatPage() {
  const session = await requireProfile();

  return (
    <div className="min-h-screen bg-[#f7f4ef]">
      <Navbar email={session.email} isAdmin={session.profile?.role === "admin"} userId={session.userId} />

      <main className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="text-xl font-semibold text-[#1f2933]">Add a new cat</h1>
        <p className="mt-1 mb-6 text-sm text-[#6b7480]">
          Upload the vaccination certificate from your vet — an admin verifies it before your cat
          appears in Discover.
        </p>

        <div className="rounded-2xl border border-[#e3ddd3] bg-white p-6 shadow-sm">
          <CatForm />
        </div>
      </main>
    </div>
  );
}
