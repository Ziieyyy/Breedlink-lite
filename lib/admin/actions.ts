"use server";

import { revalidatePath, refresh } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getSession } from "@/lib/auth/guards";

export type AdminActionResult = { error: string };

async function requireAdminId(): Promise<string> {
  const session = await getSession();
  if (!session || session.profile?.role !== "admin") {
    throw new Error("Admins only.");
  }
  return session.userId;
}

export async function reviewCertificate(
  formData: FormData,
): Promise<AdminActionResult | void> {
  let adminId: string;
  try {
    adminId = await requireAdminId();
  } catch {
    return { error: "Only admins can review certificates." };
  }

  const catId = String(formData.get("cat_id") ?? "");
  const decision = String(formData.get("decision") ?? "");
  if (!catId || !["verified", "rejected"].includes(decision)) {
    return { error: "Invalid review action." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("cats")
    .update({
      vaccination_status: decision,
      reviewed_by: adminId,
      reviewed_at: new Date().toISOString(),
    })
    .eq("id", catId)
    .eq("vaccination_status", "pending");

  if (error) return { error: `Could not save the review: ${error.message}` };

  revalidatePath("/admin/verifications");
  revalidatePath("/dashboard");
  revalidatePath("/discover");
  revalidatePath(`/cats/${catId}`);
  // Re-run the current route so the reviewed card leaves the queue in place.
  refresh();
}

export async function reviewCertificateAction(formData: FormData): Promise<void> {
  await reviewCertificate(formData);
}
