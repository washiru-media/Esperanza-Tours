"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function BookingPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "Tour package", destination: "", travel_date: "", travellers: "2", notes: "" });
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  function update(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setStatus("");
    try {
      const supabase = createClient();
      const { error } = await supabase.from("booking_enquiries").insert({ ...form, travellers: Number(form.travellers) });
      if (error) throw error;
      setStatus("Thank you. Your enquiry has been received. Our team will contact you to confirm availability and pricing.");
      setForm({ name: "", email: "", phone: "", service: "Tour package", destination: "", travel_date: "", travellers: "2", notes: "" });
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Unable to submit right now. Please try again or contact our team.");
    } finally { setBusy(false); }
  }
  const field = "w-full border border-[#e8d8ca] bg-white px-4 py-3 text-sm outline-none focus:border-[#df5b00]";
  return <section className="section-pad"><div className="container grid gap-12 lg:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow">Start planning</p><h1 className="serif mt-4 text-5xl leading-tight text-[#24201d]">Let’s plan something unforgettable.</h1><p className="mt-6 text-sm leading-8 text-[#665b53]">Share a few details about the journey you have in mind. Our travel team will get in touch to discuss availability, itinerary options and pricing in Kenyan shillings.</p><div className="mt-8 border-l-2 border-[#f26a00] pl-5 text-sm leading-7 text-[#665b53]">Submitting this form is an enquiry, not a confirmed reservation or payment. Your booking is confirmed only after availability and payment terms are agreed.</div></div>
    <form onSubmit={submit} className="card-shadow grid gap-5 bg-white p-7 sm:grid-cols-2 sm:p-10"><h2 className="serif col-span-full text-3xl text-[#24201d]">Your travel enquiry</h2>
      <label className="grid gap-2 text-xs font-semibold text-[#4b4038]">Full name<input required name="name" value={form.name} onChange={update} className={field}/></label>
      <label className="grid gap-2 text-xs font-semibold text-[#4b4038]">Email address<input required type="email" name="email" value={form.email} onChange={update} className={field}/></label>
      <label className="grid gap-2 text-xs font-semibold text-[#4b4038]">Phone / WhatsApp<input required name="phone" value={form.phone} onChange={update} className={field}/></label>
      <label className="grid gap-2 text-xs font-semibold text-[#4b4038]">Service<select name="service" value={form.service} onChange={update} className={field}>{["Tour package","Accommodation","Transport / Car hire","Airport transfer","Safari adventure","Corporate / Group tour","International holiday","Custom travel"].map(x=><option key={x}>{x}</option>)}</select></label>
      <label className="grid gap-2 text-xs font-semibold text-[#4b4038]">Destination<input name="destination" value={form.destination} onChange={update} placeholder="Where would you like to go?" className={field}/></label>
      <label className="grid gap-2 text-xs font-semibold text-[#4b4038]">Preferred travel date<input type="date" name="travel_date" value={form.travel_date} onChange={update} className={field}/></label>
      <label className="grid gap-2 text-xs font-semibold text-[#4b4038]">Number of travellers<input required min="1" type="number" name="travellers" value={form.travellers} onChange={update} className={field}/></label>
      <label className="grid gap-2 text-xs font-semibold text-[#4b4038] sm:col-span-2">Tell us more<textarea rows={4} name="notes" value={form.notes} onChange={update} placeholder="Your preferences, budget or any special requests..." className={field}/></label>
      <div className="sm:col-span-2"><button disabled={busy} className="btn-primary w-full disabled:opacity-50">{busy ? "Sending..." : "Submit travel enquiry"}</button>{status && <p role="status" className="mt-4 text-sm text-[#24201d]">{status}</p>}</div>
    </form>
  </div></section>;
}
