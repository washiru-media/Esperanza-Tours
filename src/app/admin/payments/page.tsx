import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import PaymentReviewTable from "./PaymentReviewTable";
export const dynamic = "force-dynamic";
export default async function AdminPaymentsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: admin } = await supabase.from("admin_users").select("role").eq("user_id", user.id).maybeSingle();
  if (!admin || !["super_admin","admin","staff"].includes(admin.role)) redirect("/admin/login");
  const { data } = await supabase.from("payment_submissions").select("*,booking_enquiries(reference,name,email,phone,service,destination)").order("created_at",{ascending:false});
  return <main className="min-h-screen bg-[#fffaf5]"><div className="border-b border-[#ead9ca] bg-[#24201d] text-white"><div className="container py-7"><p className="eyebrow">Finance</p><h1 className="serif mt-2 text-4xl">Payment verification</h1><p className="mt-2 text-sm text-white/70">Check each payment against your M-Pesa or PayPal account before confirming a booking.</p></div></div><div className="container py-10"><PaymentReviewTable initialPayments={data ?? []}/></div></main>;
}