import { Navbar } from "@/components/navbar";
import { CatForm } from "@/components/cat-form";
import { requireProfile } from "@/lib/auth/guards";

export const instant = false;

export default async function NewCatPage() {
  const session = await requireProfile();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar email={session.email} userId={session.userId} />

      <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-8">
        <h1 className="font-serif text-2xl font-medium tracking-tight text-ink">Add a new cat</h1>
        <p className="mt-1 text-sm text-muted">
          Upload the vaccination certificate from your vet — an admin verifies it before your cat
          appears in Discover.
        </p>

        <div className="mt-6 rounded-lg border border-border bg-surface p-6">
          <CatForm />
        </div>
      </main>

    </div>
  );
}
