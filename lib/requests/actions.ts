"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getSession } from "@/lib/auth/guards";

export type RequestActionResult = { error: string };

export async function sendMatchRequest(formData: FormData): Promise<RequestActionResult | void> {
  const session = await getSession();
  if (!session) redirect("/login");

  const fromCatId = String(formData.get("from_cat_id") ?? "");
  const toCatId = String(formData.get("to_cat_id") ?? "");
  const message = String(formData.get("message") ?? "").trim() || null;

  if (!fromCatId || !toCatId) return { error: "Please pick one of your cats to send from." };
  if (fromCatId === toCatId) return { error: "You cannot match a cat with itself." };

  const supabase = await createClient();

  // Fetch the target cat first to return a friendly error when RLS hides it.
  const { data: target } = await supabase.from("cats").select("id, name").eq("id", toCatId).single();
  if (!target) return { error: "This cat is not available for matching." };

  const { data: fromCat } = await supabase
    .from("cats")
    .select("id, name")
    .eq("id", fromCatId)
    .eq("owner_id", session.userId)
    .single();
  if (!fromCat) return { error: "Pick one of your own cats." };

  const { error } = await supabase.from("match_requests").insert({
    from_cat_id: fromCatId,
    to_cat_id: toCatId,
    from_owner_id: session.userId,
    to_owner_id: (await supabase.from("cats").select("owner_id").eq("id", toCatId).single()).data?.owner_id,
    message,
    status: "pending",
  });

  if (error) {
    if (error.code === "23505") return { error: "You already sent a request between these two cats." };
    if (error.code === "42501") return { error: "This cat is not accepting match requests." };
    return { error: `Could not send the request: ${error.message}` };
  }

  revalidatePath("/requests");
  redirect("/requests");
}

export async function respondToRequest(formData: FormData): Promise<void> {
  const session = await getSession();
  if (!session) redirect("/login");

  const requestId = String(formData.get("request_id") ?? "");
  const decision = String(formData.get("decision") ?? "");
  if (!["accepted", "declined", "cancelled"].includes(decision)) return;

  const supabase = await createClient();
  await supabase
    .from("match_requests")
    .update({
      status: decision,
      responded_at: decision === "pending" ? null : new Date().toISOString(),
    })
    .eq("id", requestId)
    // The RLS policies allow the recipient to accept/decline and the sender to cancel.
    .or(`to_owner_id.eq.${session.userId},from_owner_id.eq.${session.userId}`);

  revalidatePath("/requests");
}

export async function respondActionWrapper(formData: FormData): Promise<void> {
  await respondToRequest(formData);
}
