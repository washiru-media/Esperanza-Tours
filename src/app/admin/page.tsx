import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

type Enquiry = { id: string; reference: string; name: string; service: string; destination: string | null; status: string; created_at: string };

function Metric({ label, value, note }: { label: string; value: number | string; note: string }) {
  return <div className="border border-[#ead9ca] bg-white p-5"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#8b6b56]">{label}</p><p className="serif mt-3 text-4xl text-[#24201d]">{value}</p><p className="mt-2 text-xs text-[#75685e]">{note}</p></div>;
}

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: admin } = await supabase.from("admin_users").select("role").eq("user_id", user.id).maybeSingle();
  if (!admin || !["super_admin", "admin", "staff"].includes(admin.role)) redirect("/admin/login?error=unauthorised");

  const [enquiries, bookings, destinations, packages, recent] = await Promise.all([
    supabase.from("booking_enquiries").select("*", { count: "exact", head: true }),
    supabase.from("bookings").select("*", { count: "exact", head: true }),
    supabase.from("destinations").select("*", { count: "exact", head: true }),
    supabase.from("tour_packages").select("*", { count: "exact", head: true }),
    supabase.from("booking_enquiries").select("id,reference,name,service,destination,status,created_at").order("created_at", { ascending: false }).limit(6)
  ]);

  const links = [
    ["Destinations", "/admin/destinations", "Manage places and destination content"],
    ["Photo gallery", "/admin/gallery", "Upload, publish and arrange website photos"],
    ["Tour packages", "/admin/packages", "Edit itineraries, prices and availability"],
    ["Enquiries", "/admin/enquiries", "Review and respond to travel requests"],
    ["Bookings", "/admin/bookings", "Track reservations and booking status"],
    ["Payments", "/admin/payments", "Review payment records and balances"],
    ["Settings", "/admin/settings", "Configure deposits and website settings"]
  ];

  return <main className="min-h-screen bg-[#fffaf5]">
    <div className="border-b border-[#ead9ca] bg-[#24201d] text-white"><div className="container flex flex-wrap items-center justify-between gap-4 py-6"><div><p className="text-[10px] uppercase tracking-[.25em] text-[#ff8a24]">Esperanza Tourism</p><h1 className="serif mt-1 text-3xl">Administration</h1></div><div className="text-right"><p className="text-xs text-[#e4e9e4]">{user.email}</p><p className="mt-1 text-[10px] uppercase tracking-widest text-[#ff8a24]">{admin.role.replace("_", " ")}</p></div></div></div>
    <div className="container py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Overview</p><h2 className="serif mt-2 text-4xl text-[#24201d]">Welcome back.</h2><p className="mt-2 text-sm text-[#6c766f]">Your travel business at a glance.</p></div><Link href="/" className="text-xs font-bold uppercase tracking-widest text-[#df5b00]">View website ↗</Link></div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric label="Travel enquiries" value={enquiries.count ?? "—"} note="All submitted enquiries"/><Metric label="Bookings" value={bookings.count ?? "—"} note="Recorded reservations"/><Metric label="Destinations" value={destinations.count ?? "—"} note="Destination records"/><Metric label="Tour packages" value={packages.count ?? "—"} note="Package records"/></div>
      <h3 className="serif mt-12 text-2xl text-[#24201d]">Management</h3>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{links.map(([title, href, desc]) => <Link key={href} href={href} className="group border border-[#ead9ca] bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#f26a00]"><p className="serif text-2xl text-[#24201d]">{title}</p><p className="mt-2 text-sm text-[#75685e]">{desc}</p><p className="mt-6 text-[10px] font-bold uppercase tracking-[.18em] text-[#df5b00]">Open module →</p></Link>)}</div>
      <div className="mt-12 border border-[#ead9ca] bg-white p-6"><h3 className="serif text-2xl text-[#24201d]">Recent enquiries</h3>
        {recent.data?.length ? <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm"><thead className="border-b border-[#ead9ca] text-[10px] uppercase tracking-widest text-[#8b6b56]"><tr><th className="py-3">Reference / Guest</th><th>Service</th><th>Destination</th><th>Status</th><th>Date</th></tr></thead><tbody>{(recent.data as Enquiry[]).map(item => <tr key={item.id} className="border-b border-[#f8eee6]"><td className="py-4"><span className="block font-semibold text-[#24201d]">{item.reference}</span><span className="text-xs text-[#75685e]">{item.name}</span></td><td>{item.service}</td><td>{item.destination || "—"}</td><td><span className="rounded-full bg-[#fff0e5] px-2 py-1 text-xs">{item.status}</span></td><td className="text-xs text-[#75685e]">{new Date(item.created_at).toLocaleDateString("en-KE")}</td></tr>)}</tbody></table></div> : <p className="mt-4 text-sm text-[#75685e]">No enquiries have been submitted yet.</p>}
      </div>
    </div>
  </main>;
}
