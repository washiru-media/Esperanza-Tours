"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(params.get("error") === "unauthorised" ? "This account does not have administrator access." : "");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const supabase = createClient();
      const { data, error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (signInError) throw signInError;
      const { data: admin, error: roleError } = await supabase.from("admin_users").select("role").eq("user_id", data.user.id).maybeSingle();
      if (roleError || !admin || !["super_admin", "admin", "staff"].includes(admin.role)) {
        await supabase.auth.signOut();
        throw new Error("This account is not authorised to access the administration portal.");
      }
      router.replace("/admin"); router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to sign in. Please try again.");
    } finally { setBusy(false); }
  }

  return <main className="grid min-h-[75vh] place-items-center bg-[#f7f4ed] px-5 py-16"><div className="w-full max-w-md border border-[#e7dfd1] bg-white p-8 shadow-[0_18px_50px_rgba(15,35,28,.08)] sm:p-10">
    <p className="text-center text-[10px] font-bold uppercase tracking-[.25em] text-[#a0804c]">Esperanza Tourism</p><h1 className="serif mt-3 text-center text-4xl text-[#123c32]">Admin sign in</h1><p className="mt-3 text-center text-sm text-[#778078]">Sign in with your authorised administrator account.</p>
    <form onSubmit={submit} className="mt-8 grid gap-5">
      <label className="grid gap-2 text-xs font-semibold text-[#48564e]">Email address<input required type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} className="w-full border border-[#ded7ca] px-4 py-3 text-sm outline-none focus:border-[#9b7c48]"/></label>
      <label className="grid gap-2 text-xs font-semibold text-[#48564e]">Password<input required type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full border border-[#ded7ca] px-4 py-3 text-sm outline-none focus:border-[#9b7c48]"/></label>
      {error && <p role="alert" className="bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <button disabled={busy} className="btn-primary w-full disabled:opacity-60">{busy ? "Signing in..." : "Sign in securely"}</button>
    </form><Link href="/" className="mt-7 block text-center text-xs font-semibold uppercase tracking-widest text-[#9b7c48]">← Back to website</Link>
  </div></main>;
}
