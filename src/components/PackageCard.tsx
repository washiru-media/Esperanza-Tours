import Link from "next/link";
type Props = { name: string; location: string; days: string; price: string; image: string; tag: string };
export default function PackageCard(p: Props) {
  return <article className="group overflow-hidden bg-white card-shadow">
    <div className="relative h-64 overflow-hidden"><img src={p.image} alt={p.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/><span className="absolute left-4 top-4 bg-[#f7f4ed] px-3 py-2 text-[9px] font-bold uppercase tracking-[.16em] text-[#123c32]">{p.tag}</span></div>
    <div className="p-6"><p className="text-xs uppercase tracking-widest text-[#9b7c48]">{p.location}</p><h3 className="serif mt-2 text-2xl text-[#123c32]">{p.name}</h3><div className="mt-4 flex justify-between gap-3 border-t border-[#eee8dd] pt-4 text-xs text-[#68736c]"><span>{p.days}</span><strong className="text-[#263b31]">{p.price}</strong></div><Link href="/booking" className="mt-5 inline-block text-[10px] font-bold uppercase tracking-[.18em] text-[#9b7c48]">Enquire / Book →</Link></div>
  </article>;
}
