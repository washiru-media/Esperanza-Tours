import Link from "next/link";
type Props = { name: string; location: string; days: string; price: string; image: string; tag: string };
export default function PackageCard(p: Props) {
  return <article className="group overflow-hidden bg-white card-shadow">
    <div className="relative h-64 overflow-hidden"><img src={p.image} alt={p.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/><span className="absolute left-4 top-4 bg-[#fffaf5] px-3 py-2 text-[9px] font-bold uppercase tracking-[.16em] text-[#24201d]">{p.tag}</span></div>
    <div className="p-6"><p className="text-xs uppercase tracking-widest text-[#df5b00]">{p.location}</p><h3 className="serif mt-2 text-2xl text-[#24201d]">{p.name}</h3><div className="mt-4 flex justify-between gap-3 border-t border-[#f4e5d8] pt-4 text-xs text-[#665b53]"><span>{p.days}</span><strong className="text-[#2b2520]">{p.price}</strong></div><Link href="/booking" className="mt-5 inline-block text-[10px] font-bold uppercase tracking-[.18em] text-[#df5b00]">Enquire / Book →</Link></div>
  </article>;
}
