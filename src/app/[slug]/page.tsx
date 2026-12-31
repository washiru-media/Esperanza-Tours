import Link from "next/link";
import { notFound } from "next/navigation";
import { destinations, packages, services } from "@/lib/data";

const pages: Record<string, { title: string; intro: string; image: string }> = {
  destinations: { title: "Discover extraordinary destinations", intro: "Explore remarkable places across Kenya and beyond, each with its own rhythm, character and unforgettable moments.", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=85" },
  "tour-packages": { title: "Journeys curated with care", intro: "Explore considered travel experiences, from memorable safaris to restorative coastal escapes.", image: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=1800&q=85" },
  accommodation: { title: "Stay somewhere special", intro: "Find welcoming hotels, lodges and retreats selected to complement your journey.", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1800&q=85" },
  transport: { title: "Travel in comfort", intro: "Private transport and car hire options to make every part of your journey smooth.", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1800&q=85" },
  "airport-transfers": { title: "Arrive with ease", intro: "Reliable airport transfers and a warm welcome from the moment you land.", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1800&q=85" },
  safari: { title: "Closer to the wild", intro: "Experience Kenya’s wildlife, open landscapes and extraordinary natural beauty.", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=85" },
  "corporate-travel": { title: "Corporate and group travel", intro: "Well-organised travel solutions for teams, events, retreats and group experiences.", image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1800&q=85" },
  "international-holidays": { title: "Explore beyond borders", intro: "Thoughtfully planned international holidays with support through every step.", image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1800&q=85" },
  "custom-travel": { title: "A journey made around you", intro: "Tell us what you imagine. We will help bring together the places, pace and experiences that make it yours.", image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1800&q=85" },
  about: { title: "Travel with meaning", intro: "Esperanza Tourism is here to make discovering the world feel personal, seamless and inspiring.", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85" },
  contact: { title: "We would love to hear from you", intro: "Speak to our team about your next escape, a group itinerary or a travel idea waiting to take shape.", image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1800&q=85" }
};

export function generateStaticParams() { return Object.keys(pages).map(slug => ({ slug })); }

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  return <><section className="relative flex min-h-[430px] items-center bg-[#123c32] text-white"><img src={page.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40"/><div className="absolute inset-0 bg-gradient-to-r from-[#092820]/90 to-transparent"/><div className="container relative py-24"><p className="eyebrow">Esperanza Tourism</p><h1 className="serif mt-5 max-w-3xl text-5xl sm:text-6xl">{page.title}</h1><p className="mt-5 max-w-xl text-sm leading-7 text-white/80">{page.intro}</p><Link href="/booking" className="btn-primary mt-8">Enquire with us</Link></div></section>
    {slug === "tour-packages" && <section className="section-pad"><div className="container grid gap-7 md:grid-cols-3">{packages.map(p=><article key={p.name} className="overflow-hidden bg-white card-shadow"><img src={p.image} alt={p.name} className="h-56 w-full object-cover"/><div className="p-6"><p className="text-xs uppercase tracking-widest text-[#9b7c48]">{p.location}</p><h2 className="serif mt-2 text-2xl text-[#123c32]">{p.name}</h2><p className="mt-3 text-sm text-[#68736c]">{p.days} · {p.price}</p><Link href="/booking" className="mt-5 inline-block text-xs font-bold uppercase tracking-widest text-[#9b7c48]">Enquire →</Link></div></article>)}</div></section>}
    {slug === "destinations" && <section className="section-pad"><div className="container grid gap-7 md:grid-cols-3">{destinations.map(d=><article key={d.name} className="relative h-80 overflow-hidden"><img src={d.image} alt={d.name} className="h-full w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-[#092820]/90 to-transparent"/><div className="absolute bottom-0 p-6 text-white"><h2 className="serif text-3xl">{d.name}</h2><p className="mt-1 text-xs uppercase tracking-widest text-white/70">{d.region}</p></div></article>)}</div></section>}
    <section className="bg-[#eee9df] py-16 text-center"><div className="container"><h2 className="serif text-3xl text-[#123c32]">Let’s make it happen.</h2><Link href="/booking" className="btn-primary mt-6">Start your enquiry</Link></div></section>
  </>;
}
