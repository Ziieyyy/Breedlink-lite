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
    <div className="min-h-screen bg-[#f7f4ef]">
      <Navbar email={session.email} isAdmin={session.profile?.role === "admin"} userId={session.userId} />

      <main className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="text-xl font-semibold text-[#1f2933]">Edit {cat.name}</h1>
        <p className="mt-1 mb-6 text-sm text-[#6b7480]">
          Changing the vaccination certificate re-queues the cat for admin verification.
        </p>

        <div className="rounded-2xl border border-[#e3ddd3] bg-white p-6 shadow-sm">
          <CatForm cat={cat} />
        </div>
      </main>
    </div>
  );
}
