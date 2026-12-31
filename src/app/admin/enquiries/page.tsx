import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import EnquiryTable from "./EnquiryTable";

export const dynamic = "force-dynamic";

export default async function EnquiriesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: admin } = await supabase.from("admin_users").select("role").eq("user_id", user.id).maybeSingle();
  if (!admin || !["super_admin", "admin", "staff"].includes(admin.role)) redirect("/admin/login?error=unauthorised");
  const { data, error } = await supabase.from("booking_enquiries").select("id,reference,name,email,phone,service,destination,travel_date,travellers,notes,status,created_at").order("created_at", { ascending: false });
  return <main className="min-h-screen bg-[#f7f4ed]"><div className="border-b border-[#e5ddcf] bg-[#123c32] text-white"><div className="container py-6"><Link href="/admin" className="text-xs uppercase tracking-widest text-[#d4b77e]">← Dashboard</Link><h1 className="serif mt-3 text-3xl">Travel enquiries</h1></div></div><div className="container py-9">{error ? <p className="border border-red-200 bg-white p-5 text-sm text-red-700">Could not load enquiries: {error.message}. Check that the administrator security migration has been applied in Supabase.</p> : <EnquiryTable enquiries={data ?? []}/>}</div></main>;
}
