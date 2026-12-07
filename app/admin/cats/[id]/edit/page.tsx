import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";
import { AdminCatForm } from "@/components/admin-cat-form";
import { VerificationBadge } from "@/components/status-badge";
import { CatMarkIcon } from "@/components/icons";

export const instant = false;

type AdminCatEditPageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminCatEditPage({ params }: AdminCatEditPageProps) {
  await requireAdmin();
  const { id } = await params;
  const supabase = await createClient();

  const { data: cat } = await supabase.from("cats").select("*").eq("id", id).single();
  if (!cat) notFound();

  return (
    <div>
      <Link
        href="/admin/cats"
        className="mb-4 inline-block text-sm font-medium text-accent-hover hover:underline"
      >
        ← Back to cat management
      </Link>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md bg-surface-alt">
            {cat.photo_url ? (
              <Image src={cat.photo_url} alt={cat.name} fill sizes="56px" className="object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-muted-2">
                <CatMarkIcon className="h-5 w-5" />
              </div>
            )}
          </div>
          <div>
            <h1 className="font-serif text-2xl font-medium tracking-tight text-ink">Edit {cat.name}</h1>
            <p className="mt-0.5 text-sm text-muted">
              Correct or complete this cat profile on the owner&apos;s behalf.
            </p>
          </div>
        </div>
        <VerificationBadge status={cat.vaccination_status} />
      </div>

      <div className="max-w-2xl rounded-lg border border-border bg-surface p-6">
        <AdminCatForm cat={cat} />
      </div>
    </div>
  );
}
