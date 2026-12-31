import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import PackageManager from "./PackageManager";
export const dynamic = "force-dynamic";
export default async function PackagesAdminPage() {
 const supabase=await createClient();const {data:{user}}=await supabase.auth.getUser();if(!user)redirect("/admin/login");
 const {data:admin}=await supabase.from("admin_users").select("role").eq("user_id",user.id).maybeSingle();if(!admin||!["super_admin","admin","staff"].includes(admin.role))redirect("/admin/login?error=unauthorised");
 const [{data:packages,error},{data:destinations}]=await Promise.all([supabase.from("tour_packages").select("id,destination_id,name,slug,description,duration_days,price_kes,capacity,image_url,is_active,created_at").order("created_at",{ascending:false}),supabase.from("destinations").select("id,name").order("name")]);
 return <main className="min-h-screen bg-[#f7f4ed]"><header className="bg-[#123c32] text-white"><div className="container py-6"><Link href="/admin" className="text-xs uppercase tracking-widest text-[#d4b77e]">← Dashboard</Link><h1 className="serif mt-3 text-3xl">Tour packages</h1><p className="mt-2 text-sm text-[#dbe3dd]">Create and maintain your travel experiences and KES pricing.</p></div></header><div className="container py-9">{error?<p className="bg-white p-5 text-sm text-red-700">{error.message}</p>:<PackageManager initial={packages??[]} destinations={destinations??[]}/>}</div></main>;
}
