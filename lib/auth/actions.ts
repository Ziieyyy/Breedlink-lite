"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export async function login(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const requestedNext = String(formData.get("next") ?? "");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect(`/login?error=${encodeURIComponent("Invalid email or password")}`);

  // Admins land in the admin portal unless they explicitly requested
  // another destination (e.g. a protected page they were sent to).
  if (!requestedNext && email === "admin@breedlink.example.com") {
    redirect("/admin/overview");
  }

  redirect(requestedNext.startsWith("/") ? requestedNext : "/dashboard");
}

export async function signup(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const fullName = String(formData.get("full_name") ?? "").trim();
  const confirmPassword = String(formData.get("confirm_password") ?? "");

  if (password !== confirmPassword) {
    redirect(`/login?mode=signup&error=${encodeURIComponent("Passwords do not match")}`);
  }
  if (password.length < 8) {
    redirect(`/login?mode=signup&error=${encodeURIComponent("Password must be at least 8 characters")}`);
  }
  if (!fullName) {
    redirect(`/login?mode=signup&error=${encodeURIComponent("Please enter your full name")}`);
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: await getBaseUrl(),
    },
  });

  if (error) {
    redirect(`/login?mode=signup&error=${encodeURIComponent(error.message)}`);
  }

  // Email confirmation is disabled for the demo, so a session comes back
  // immediately; if it ever gets re-enabled, fall through to the login page.
  if (data.session) redirect("/onboarding");
  redirect("/login");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function saveOnboarding(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const fullName = String(formData.get("full_name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const university = String(formData.get("university") ?? "").trim();

  if (!fullName || !phone || !university) {
    redirect("/onboarding?error=Please fill in all fields");
  }

  const { error } = await supabase
    .from("profiles")
    .update({ full_name: fullName, phone, university })
    .eq("id", user.id);

  if (error) redirect("/onboarding?error=Could not save your profile. Please try again.");

  redirect("/dashboard");
}

async function getBaseUrl() {
  const headerList = await headers();
  const host = headerList.get("host") ?? "localhost:3000";
  const proto = headerList.get("x-forwarded-proto") ?? "http";
  return `${proto}://${host}`;
}
