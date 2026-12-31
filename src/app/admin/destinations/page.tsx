import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import DestinationManager from "./DestinationManager";
export const dynamic = "force-dynamic";
export default async function DestinationsAdminPage() {
 const supabase=await createClient(); const {data:{user}}=await supabase.auth.getUser();
 if(!user) redirect("/admin/login");
 const {data:admin}=await supabase.from("admin_users").select("role").eq("user_id",user.id).maybeSingle();
 if(!admin || !["super_admin","admin","staff"].includes(admin.role)) redirect("/admin/login?error=unauthorised");
 const {data,error}=await supabase.from("destinations").select("id,name,region,description,image_url,is_active,created_at").order("created_at",{ascending:false});
 return <main className="min-h-screen bg-[#fffaf5]"><header className="bg-[#24201d] text-white"><div className="container py-6"><Link href="/admin" className="text-xs uppercase tracking-widest text-[#ff8a24]">← Dashboard</Link><h1 className="serif mt-3 text-3xl">Destinations</h1><p className="mt-2 text-sm text-[#dbe3dd]">Manage the places featured across your website.</p></div></header><div className="container py-9">{error?<p className="bg-white p-5 text-sm text-red-700">{error.message}</p>:<DestinationManager initial={data??[]}/>}</div></main>;
}
