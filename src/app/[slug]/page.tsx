import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MapPin } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const pages: Record<string, { title: string; intro: string; image: string; eyebrow: string }> = {
  destinations: { title: "Discover extraordinary destinations", intro: "Explore remarkable places across Kenya and beyond, each with its own rhythm, character and unforgettable moments.", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=85", eyebrow: "Places to remember" },
  "tour-packages": { title: "Journeys curated with care", intro: "Explore considered travel experiences, from memorable safaris to restorative coastal escapes.", image: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=1800&q=85", eyebrow: "The Esperanza collection" },
  accommodation: { title: "Stay somewhere special", intro: "Find welcoming hotels, lodges and retreats selected to complement your journey.", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1800&q=85", eyebrow: "Beautiful places to stay" },
  transport: { title: "Travel in comfort", intro: "Private transport and car hire options to make every part of your journey smooth.", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1800&q=85", eyebrow: "The journey between" },
  "airport-transfers": { title: "Arrive with ease", intro: "Reliable airport transfers and a warm welcome from the moment you land.", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1800&q=85", eyebrow: "A warm welcome" },
  safari: { title: "Closer to the wild", intro: "Experience Kenya’s wildlife, open landscapes and extraordinary natural beauty.", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=85", eyebrow: "Wild Africa" },
  "corporate-travel": { title: "Corporate and group travel", intro: "Well-organised travel solutions for teams, events, retreats and group experiences.", image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1800&q=85", eyebrow: "Together, seamlessly" },
  "international-holidays": { title: "Explore beyond borders", intro: "Thoughtfully planned international holidays with support through every step.", image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1800&q=85", eyebrow: "Beyond the horizon" },
  "custom-travel": { title: "A journey made around you", intro: "Tell us what you imagine. We will help bring together the places, pace and experiences that make it yours.", image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1800&q=85", eyebrow: "Made around you" },
  about: { title: "Travel with meaning", intro: "Esperanza Tourism is here to make discovering the world feel personal, seamless and inspiring.", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85", eyebrow: "Our story" },
  contact: { title: "We would love to hear from you", intro: "Speak to our team about your next escape, a group itinerary or a travel idea waiting to take shape.", image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1800&q=85", eyebrow: "Let's connect" }
};

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();

  const supabase = await createClient();
  const destinationsResult = slug === "destinations"
    ? await supabase.from("destinations").select("id,name,region,description,image_url").eq("is_active", true).order("name")
    : { data: [] as { id: string; name: string; region: string | null; description: string | null; image_url: string | null }[] };
  const packagesResult = slug === "tour-packages"
    ? await supabase.from("tour_packages").select("id,destination_id,name,description,duration_days,price_kes,image_url").eq("is_active", true).order("created_at", { ascending: false })
    : { data: [] as { id: string; destination_id: string | null; name: string; description: string | null; duration_days: number | null; price_kes: number; image_url: string | null }[] };
  const destinations = destinationsResult.data;
  const packages = packagesResult.data;
  const destinationIds = (packages ?? []).map(p => p.destination_id).filter(Boolean);
  const { data: linkedDestinations } = destinationIds.length
    ? await supabase.from("destinations").select("id,name").in("id", destinationIds)
    : { data: [] as {id:string;name:string}[] };
  const destinationNames = new Map((linkedDestinations ?? []).map(d => [d.id, d.name]));

  return <>
    <section className="editorial-hero">
      <img src={page.image} alt="" />
      <div className="container editorial-hero-inner">
        <p className="eyebrow">{page.eyebrow}</p>
        <h1 className="serif mt-5">{page.title}</h1>
        <p className="mt-5">{page.intro}</p>
        <Link href="/booking" className="btn-primary mt-8">Plan your journey <ArrowUpRight size={15} /></Link>
      </div>
    </section>

    {slug === "tour-packages" && <section className="section-pad"><div className="container">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Find your escape</p><h2 className="serif mt-3 text-4xl text-[#29221d]">Featured journeys</h2></div><p className="max-w-sm text-xs leading-6 text-[#776b61]">Thoughtfully selected experiences, with the details arranged around you.</p></div>
      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">{(packages ?? []).map(p=><article key={p.id} className="content-card">
        {p.image_url ? <div className="relative h-60 overflow-hidden bg-[#302821]"><img src={p.image_url} alt={p.name} className="h-full w-full object-cover transition duration-700 hover:scale-105"/><span className="absolute left-4 top-4 bg-[#fffaf4] px-3 py-2 text-[9px] font-bold uppercase tracking-widest text-[#302821]">Curated journey</span></div> : <div className="h-4 bg-[#ef6a12]"/>}
        <div className="p-6"><p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#c45a12]"><MapPin size={13}/>{p.destination_id?destinationNames.get(p.destination_id)??"Kenya":"Curated experience"}</p>
          <h2 className="serif mt-3 text-2xl leading-tight text-[#29221d]">{p.name}</h2>
          {p.description&&<p className="mt-3 text-sm leading-7 text-[#776b61]">{p.description}</p>}
          <div className="mt-5 flex flex-wrap justify-between gap-3 border-t border-[#eee3d8] pt-4 text-xs text-[#776b61]"><span>{p.duration_days? p.duration_days+" days":"Tailored duration"}</span><strong className="text-[#29221d]">From KES {Number(p.price_kes).toLocaleString("en-KE")}</strong></div>
          <Link href="/booking" className="package-card-link">Enquire about this journey <span>→</span></Link>
        </div></article>)}</div>
      {(!packages||packages.length===0)&&<div className="border border-[#eadfd3] bg-white px-6 py-14 text-center"><p className="serif text-2xl text-[#29221d]">Something wonderful is being prepared.</p><p className="mt-3 text-sm text-[#776b61]">Speak with our team and we can help plan a journey around you.</p><Link href="/booking" className="btn-primary mt-6">Enquire with us</Link></div>}
    </div></section>}

    {slug === "destinations" && <section className="section-pad"><div className="container">
      <div className="mb-10"><p className="eyebrow">Explore the map</p><h2 className="serif mt-3 text-4xl text-[#29221d]">Places that stay with you</h2></div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{(destinations ?? []).map(d=><article key={d.id} className="group relative h-[370px] overflow-hidden bg-[#24201d]">
        {d.image_url&&<img src={d.image_url} alt={d.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/>}
        <div className="absolute inset-0 bg-gradient-to-t from-[#151311]/95 via-[#151311]/10 to-transparent"/>
        <div className="absolute bottom-0 p-7 text-white"><p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#ffad70]">{d.region||"Discover Kenya"}</p><h2 className="serif mt-2 text-3xl">{d.name}</h2>{d.description&&<p className="mt-3 line-clamp-3 text-xs leading-6 text-white/75">{d.description}</p>}<Link href="/booking" className="mt-5 inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[.16em] text-white">Plan a visit <ArrowUpRight size={14}/></Link></div>
      </article>)}</div>
      {(!destinations||destinations.length===0)&&<div className="border border-[#eadfd3] bg-white px-6 py-14 text-center"><p className="serif text-2xl text-[#29221d]">New destinations are on the way.</p><p className="mt-3 text-sm text-[#776b61]">Contact our team to explore available travel ideas.</p><Link href="/booking" className="btn-primary mt-6">Plan a journey</Link></div>}
    </div></section>}

    {!["destinations","tour-packages"].includes(slug) && <section className="section-pad"><div className="container grid items-center gap-8 lg:grid-cols-[1fr_.8fr]"><div><p className="eyebrow">Travel, your way</p><h2 className="serif mt-4 text-4xl leading-tight text-[#29221d]">The details make the journey.</h2><p className="mt-4 max-w-xl text-sm leading-8 text-[#776b61]">Tell us what matters most, and our team will help shape an experience that fits your interests, timing and travel style.</p><Link href="/booking" className="btn-primary mt-7">Start planning <ArrowUpRight size={15}/></Link></div><div className="border border-[#eadfd3] bg-white p-8 sm:p-10"><p className="eyebrow">The Esperanza promise</p><p className="serif mt-4 text-3xl leading-snug text-[#29221d]">Personal service. Considered details. Memories that last.</p><div className="mt-7 h-px bg-[#eadfd3]"/><p className="mt-5 text-xs leading-7 text-[#776b61]">From the first conversation to the journey home, we are here to make the experience feel seamless.</p></div></div></section>}

    <section className="bg-[#211b17] py-16 text-center text-white"><div className="container"><p className="eyebrow">Let the journey begin</p><h2 className="serif mx-auto mt-4 max-w-2xl text-3xl sm:text-4xl">Let’s make your next journey remarkable.</h2><Link href="/booking" className="btn-primary mt-7">Start your enquiry <ArrowUpRight size={15}/></Link></div></section>
  </>;
}
