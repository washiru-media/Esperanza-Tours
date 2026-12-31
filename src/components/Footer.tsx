import Image from "next/image";
import Link from "next/link";
export default function Footer() {
  return <footer className="bg-[#151311] text-white">
    <div className="container grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
      <div><div className="serif text-3xl tracking-widest">ESPERANZA</div><div className="mt-1 text-[10px] tracking-[.4em] text-[#f26a00]">TOURISM</div><p className="mt-5 max-w-sm text-sm leading-7 text-white/65">Journeys thoughtfully designed. Discover Kenya and beyond with considered travel experiences and personal service.</p></div>
      <div><p className="eyebrow">Explore</p><div className="mt-5 grid gap-3 text-sm text-white/70"><Link href="/destinations">Destinations</Link><Link href="/tour-packages">Tour packages</Link><Link href="/accommodation">Accommodation</Link><Link href="/custom-travel">Custom travel</Link></div></div>
      <div><p className="eyebrow">Get in touch</p><div className="mt-5 grid gap-3 text-sm text-white/70"><a href="tel:+254724253280">+254 724 253 280</a><Link href="/contact">Contact our team</Link><Link href="/booking">Start planning</Link></div></div>
    </div>
    <div className="border-t border-white/10"><div className="container flex flex-wrap justify-between gap-3 py-5 text-xs text-white/45"><span>© {new Date().getFullYear()} Esperanza Tourism. All rights reserved.</span><span>Travel beautifully. Travel confidently.</span></div></div>
  </footer>;
}
