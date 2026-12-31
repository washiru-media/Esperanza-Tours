import Image from "next/image";
import Link from "next/link";
import { Menu, Phone } from "lucide-react";

const links = [
  ["Destinations", "/destinations"], ["Experiences", "/tour-packages"],
  ["Stay", "/accommodation"], ["Transport", "/transport"], ["About", "/about"]
];

export default function Header() {
  return <header className="sticky top-0 z-50 border-b border-[#e9e2d5] bg-[#fffaf5]/95 backdrop-blur">
    <div className="container flex h-[76px] items-center justify-between gap-6">
      <Link href="/" aria-label="Esperanza Tourism home" className="relative block h-[66px] w-[150px] shrink-0 sm:w-[175px]">
        <Image src="/esperanza-tourism-logo.svg" alt="Esperanza Tourism" fill priority sizes="175px" className="object-contain object-left" />
      </Link>
      <nav className="hidden items-center gap-7 lg:flex">
        {links.map(([label, href]) => <Link key={href} href={href} className="text-[11px] font-semibold uppercase tracking-[.12em] text-[#34443c] hover:text-[#a3834d]">{label}</Link>)}
      </nav>
      <div className="flex items-center gap-3">
        <Link href="/booking" className="btn-primary hidden sm:inline-flex">Plan your journey</Link>
        <a href="tel:+254724253280" aria-label="Call Esperanza Tourism" className="grid size-10 place-items-center border border-[#d8cfbf] text-[#24201d]"><Phone size={16}/></a>
        <details className="relative lg:hidden">
          <summary className="grid size-10 list-none place-items-center border border-[#d8cfbf]"><Menu size={19}/></summary>
          <div className="absolute right-0 top-12 z-50 grid w-56 gap-1 border border-[#ead9ca] bg-[#fffdf8] p-3 shadow-xl">
            {links.map(([label, href]) => <Link key={href} href={href} className="px-3 py-3 text-xs uppercase tracking-widest">{label}</Link>)}
            <Link href="/booking" className="btn-primary mt-2">Book a journey</Link>
          </div>
        </details>
      </div>
    </div>
  </header>;
}
