import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import BrandSettings from "./BrandSettings";
export const dynamic="force-dynamic";
export default async function AdminSettingsPage(){
 const db=await createClient();const {data:{user}}=await db.auth.getUser();if(!user)redirect("/admin/login");
 const {data:admin}=await db.from("admin_users").select("role").eq("user_id",user.id).maybeSingle();if(!admin||!["super_admin","admin","staff"].includes(admin.role))redirect("/admin/login");
 const {data}=await db.from("site_settings").select("value").eq("key","branding").maybeSingle();
 return <main className="min-h-screen bg-[#fffaf5]"><div className="border-b border-[#ead9ca] bg-[#24201d] text-white"><div className="container py-7"><p className="eyebrow">Website controls</p><h1 className="serif mt-2 text-4xl">Brand & social settings</h1></div></div><div className="container py-10"><BrandSettings initialValue={data?.value??{logo_url:null,social_links:{facebook:"",instagram:"",tiktok:"",youtube:"",x:""}}}/></div></main>;
}