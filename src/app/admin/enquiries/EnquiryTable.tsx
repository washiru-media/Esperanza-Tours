"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Enquiry = { id: string; reference: string; name: string; email: string; phone: string; service: string; destination: string | null; travel_date: string | null; travellers: number; notes: string | null; status: string; created_at: string };
const statuses = ["new", "contacted", "quoted", "awaiting_payment", "confirmed", "cancelled", "completed"];

export default function EnquiryTable({ enquiries: initial }: { enquiries: Enquiry[] }) {
  const [items, setItems] = useState(initial);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState("");
  async function changeStatus(id: string, status: string) {
    setSaving(id); setMessage("");
    const { error } = await createClient().from("booking_enquiries").update({ status }).eq("id", id);
    if (error) setMessage(error.message);
    else { setItems(current => current.map(item => item.id === id ? { ...item, status } : item)); setMessage("Enquiry status updated."); }
    setSaving("");
  }
  return <div className="border border-[#e7dfd1] bg-white p-5 sm:p-7"><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><p className="eyebrow">Customer requests</p><h2 className="serif mt-2 text-2xl text-[#123c32]">All enquiries ({items.length})</h2></div><button onClick={()=>location.reload()} className="border border-[#ded7ca] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#123c32]">Refresh</button></div>{message && <p role="status" className="mb-4 text-sm text-[#52665a]">{message}</p>}
    {items.length === 0 ? <p className="py-8 text-sm text-[#778078]">No travel enquiries have been received yet.</p> : <div className="grid gap-4">{items.map(item=><article key={item.id} className="border border-[#eee8dd] p-4 sm:p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-[10px] font-bold tracking-widest text-[#a0804c]">{item.reference}</p><h3 className="serif mt-1 text-xl text-[#123c32]">{item.name}</h3><p className="mt-1 text-xs text-[#778078]">{item.email} · {item.phone}</p></div><select aria-label={`Status for ${item.reference}`} disabled={saving===item.id} value={item.status} onChange={e=>changeStatus(item.id,e.target.value)} className="border border-[#ded7ca] bg-[#fffdf8] px-3 py-2 text-xs">{statuses.map(s=><option key={s} value={s}>{s.replaceAll("_"," ")}</option>)}</select></div><div className="mt-4 grid gap-2 text-sm text-[#59665e] sm:grid-cols-3"><p><b>Service:</b> {item.service}</p><p><b>Destination:</b> {item.destination || "Not specified"}</p><p><b>Travel date:</b> {item.travel_date || "Flexible"}</p><p><b>Travellers:</b> {item.travellers}</p><p><b>Received:</b> {new Date(item.created_at).toLocaleString("en-KE")}</p></div>{item.notes && <p className="mt-3 border-t border-[#eee8dd] pt-3 text-sm leading-6 text-[#778078]">{item.notes}</p>}</article>)}</div>}
  </div>;
}
