import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import GalleryManager from "./GalleryManager";

export const dynamic = "force-dynamic";
export default async function AdminGalleryPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: admin } = await supabase.from("admin_users").select("role").eq("user_id", user.id).maybeSingle();
  if (!admin || !["super_admin","admin","staff"].includes(admin.role)) redirect("/admin/login");
  const { data } = await supabase.from("gallery_images").select("*").order("display_order").order("created_at",{ascending:false});
  return <main className="min-h-screen bg-[#fffaf5]"><div className="border-b border-[#ead9ca] bg-[#24201d] text-white"><div className="container py-7"><p className="eyebrow">Website content</p><h1 className="serif mt-2 text-4xl">Photo gallery</h1><p className="mt-2 text-sm text-white/70">Upload and manage the photographs visitors see on your homepage.</p></div></div><div className="container py-10"><GalleryManager initialImages={data ?? []}/></div></main>;
}
