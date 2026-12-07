import { notFound, redirect } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { CatForm } from "@/components/cat-form";
import { requireProfile } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

type EditCatPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditCatPage({ params }: EditCatPageProps) {
  const session = await requireProfile();
  const { id } = await params;

  const supabase = await createClient();
  const { data: cat } = await supabase.from("cats").select("*").eq("id", id).single();

  if (!cat) notFound();
  if (cat.owner_id !== session.userId) redirect(`/cats/${id}`);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar email={session.email} userId={session.userId} />

      <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-8">
        <h1 className="font-serif text-2xl font-medium tracking-tight text-ink">Edit {cat.name}</h1>
        <p className="mt-1 text-sm text-muted">
          Changing the vaccination certificate re-queues the cat for admin verification.
        </p>

        <div className="mt-6 rounded-lg border border-border bg-surface p-6">
          <CatForm cat={cat} />
        </div>
      </main>

    </div>
  );
}
