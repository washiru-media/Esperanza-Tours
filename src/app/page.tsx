import Link from "next/link";
import { ArrowDown, Compass, ShieldCheck, Sparkles } from "lucide-react";
import PackageCard from "@/components/PackageCard";
import GalleryOrbit from "@/components/GalleryOrbit";
import SafariMorphShowcase from "@/components/SafariMorphShowcase";
import { packages, services } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function Home() {
  const supabase = await createClient();
  const { data: gallery } = await supabase.from("gallery_images").select("id,title,caption,image_url").eq("is_published", true).order("display_order", { ascending: true }).order("created_at", { ascending: false });

  return <>
    <section className="relative isolate min-h-[900px] overflow-hidden bg-[#201b17] text-white sm:min-h-[850px]">
      <img
        src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2200&q=90"
        alt="African safari landscape"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#100e0c]/75 via-[#151311]/35 to-[#100e0c]/90" />
      <div className="container relative z-10 flex min-h-[900px] items-start pb-[390px] pt-14 sm:min-h-[850px] sm:pb-[390px] sm:pt-20">
        <div className="max-w-2xl">
          <p className="eyebrow">Discover more. Experience deeply.</p>
          <h1 className="serif mt-4 max-w-xl text-4xl leading-[1.08] sm:mt-5 sm:text-6xl lg:text-7xl">
            Journeys that stay with you.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-7 text-white/85 sm:mt-5 sm:text-base sm:leading-8">
            From the wild beauty of Kenya to extraordinary escapes beyond, let us shape a journey that feels entirely your own.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-7">
            <Link href="/tour-packages" className="btn-primary">Explore experiences</Link>
            <Link href="/custom-travel" className="btn-outline">Design my journey</Link>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 z-20">
        <SafariMorphShowcase />
      </div>
      <div className="absolute right-8 top-1/2 z-10 hidden -translate-y-1/2 items-center gap-3 text-[9px] uppercase tracking-[.25em] text-white/65 xl:flex">
        <ArrowDown size={14} /> Discover Africa
      </div>
    </section>

    {gallery && gallery.length > 0 && (
      <div id="gallery" className="scroll-mt-24">
        <GalleryOrbit items={gallery} />
      </div>
    )}

    <section className="bg-[#24201d] text-white"><div className="container grid gap-8 py-7 sm:grid-cols-3">
      {[[ "Curated experiences","Thoughtful journeys, selected with care",Compass],["Personal service","A dedicated team from planning to return",Sparkles],["Travel with confidence","Clear guidance and dependable support",ShieldCheck]].map(([title, desc, Icon]) => { const I = Icon as typeof Compass; return <div key={title as string} className="flex items-center gap-4"><I size={25} className="text-[#f26a00]"/><div><p className="text-sm font-semibold">{title as string}</p><p className="mt-1 text-xs text-white/60">{desc as string}</p></div></div>; })}
    </div></section>

    <section className="section-pad"><div className="container">
      <div className="mx-auto mb-12 max-w-2xl text-center"><p className="eyebrow">The Esperanza collection</p><h2 className="serif mt-4 text-4xl text-[#24201d] sm:text-5xl">Experiences worth travelling for</h2><p className="mt-4 text-sm leading-7 text-[#665b53]">Whether you seek the thrill of the wild, the calm of the coast or the ease of a perfectly planned escape, begin here.</p></div>
      <div className="grid gap-7 md:grid-cols-3">{packages.map(p => <PackageCard key={p.name} {...p}/>)}</div>
      <div className="mt-10 text-center"><Link href="/tour-packages" className="btn-primary">View all experiences</Link></div>
    </div></section>

    <section className="bg-[#fff0e5] py-20"><div className="container grid items-center gap-12 lg:grid-cols-2">
      <div className="relative"><img src="https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=1300&q=85" alt="Elephants in Amboseli" className="h-[440px] w-full object-cover"/><div className="absolute -bottom-5 -right-3 hidden border border-[#f26a00] bg-[#fffaf5] p-5 text-center sm:block"><p className="serif text-3xl text-[#24201d]">Your</p><p className="text-[9px] uppercase tracking-[.2em] text-[#df5b00]">Journey, your way</p></div></div>
      <div><p className="eyebrow">Made around you</p><h2 className="serif mt-4 text-4xl leading-tight text-[#24201d] sm:text-5xl">Not just a trip. A story of your own.</h2><p className="mt-5 text-sm leading-8 text-[#665b53]">Tell us what inspires you, how you love to travel and the moments you hope to remember. Our team will bring the details together into a considered itinerary.</p><Link href="/custom-travel" className="btn-primary mt-8">Create a custom journey</Link></div>
    </div></section>

    <section className="section-pad"><div className="container"><div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow">Travel, thoughtfully</p><h2 className="serif mt-3 text-4xl text-[#24201d]">Our services</h2></div><Link href="/contact" className="text-xs font-bold uppercase tracking-widest text-[#df5b00]">Speak to our team →</Link></div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{services.map(s => <Link href={`/${s.slug}`} key={s.slug} className="group relative h-72 overflow-hidden bg-[#24201d]"><img src={s.image} alt={s.title} className="h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-[#100e0c] to-transparent"/><div className="absolute bottom-0 p-6 text-white"><h3 className="serif text-2xl">{s.title}</h3><p className="mt-2 text-xs leading-5 text-white/75">{s.description}</p></div></Link>)}</div>
    </div></section>
    <section className="bg-[#24201d] py-20 text-center text-white"><div className="container"><p className="eyebrow">Let the journey begin</p><h2 className="serif mx-auto mt-4 max-w-2xl text-4xl sm:text-5xl">Your next remarkable experience starts here.</h2><Link href="/booking" className="btn-primary mt-8">Plan your journey</Link></div></section>
  </>;
}
